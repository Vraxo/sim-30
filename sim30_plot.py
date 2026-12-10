import os
import sys
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

# ==============================================================================
# DEFAULT TEMPLATE (Created automatically if no file is found)
# ==============================================================================
DEFAULT_TEMPLATE = """# SIM-30 Profile Template
# Edit the Name and the 1-5 scores below, then run the script.

Name: Batman

# Social (10)
Extraversion: 5
Assertiveness: 2
Leadership: 2
Competition: 3
Antagonism: 3
Bluntness: 4
Playfulness: 5
Honesty: 4
Trust: 4
Arrogance: 4

# Internal (14)
Emotion: 5
Neuroticism: 4
Impulsiveness: 4
Adventure: 4
Resentment: 3
Entitlement: 4
Determination: 1
Discipline: 2
Freedom: 3
Self-reliance: 1
Self-Efficacy: 2
Sensitivity: 4
Self-transcendence: 3
Optimism: 4

# Mind (6)
Intuition: 1
Perceiving: 4
Creativity: 3
Openness: 3
Self-awareness: 2
Bias: 4
"""

# ==============================================================================
# SIM-30 GLOBAL DEFINITIONS
# ==============================================================================
traits_data = {
    "Category": (
        ["Social"] * 10 + 
        ["Internal"] * 14 + 
        ["Mind"] * 6
    ),
    "Trait": [
        "Extraversion", "Assertiveness", "Leadership", "Competition", "Antagonism",
        "Bluntness", "Playfulness", "Honesty", "Trust", "Arrogance",
        "Emotion", "Neuroticism", "Impulsiveness", "Adventure", "Resentment",
        "Entitlement", "Determination", "Discipline", "Freedom", "Self-reliance",
        "Self-Efficacy", "Sensitivity", "Self-transcendence", "Optimism",
        "Intuition", "Perceiving", "Creativity", "Openness", "Self-awareness", "Bias"
    ]
}

# ==============================================================================
# PROFILE PARSER
# ==============================================================================
def load_profile_from_file(file_path):
    """Parses a key-value text file to extract the Profile Name and SIM-30 scores."""
    profile_name = "UNKNOWN"
    scores = {}
    
    with open(file_path, "r", encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line or line.startswith("#"):
                continue
            
            if ":" in line:
                key, val = line.split(":", 1)
                key = key.strip()
                val = val.strip()
                
                # Strip out inline comments
                val_clean = val.split("#", 1)[0].strip()
                
                if key.lower() == "name":
                    profile_name = val_clean
                else:
                    try:
                        scores[key] = int(val_clean)
                    except ValueError:
                        pass
    return profile_name, scores

# ==============================================================================
# CHART GENERATOR PIPELINE
# ==============================================================================
def generate_chart(target_file, show_plot=False):
    """Processes a single profile text file and generates its SIM-30 chart."""
    print(f"[*] Processing: '{target_file}'...")
    
    try:
        profile_name, profile_scores = load_profile_from_file(target_file)
    except Exception as e:
        print(f"[!] Error reading file '{target_file}': {e}")
        return

    # Map the scores loaded from the text file
    df = pd.DataFrame(traits_data)
    df["Score"] = df["Trait"].map(profile_scores)

    # Check for missing values
    missing_traits = df[df["Score"].isna()]["Trait"].tolist()
    if missing_traits:
        print(f"    [!] Warning: Missing or misspelled traits: {', '.join(missing_traits)}")
        df["Score"] = df["Score"].fillna(3)

    # Auto-Calculate SIM-30 Signature
    social_avg = df[df["Category"] == "Social"]["Score"].mean()
    internal_avg = df[df["Category"] == "Internal"]["Score"].mean()
    mind_avg = df[df["Category"] == "Mind"]["Score"].mean()

    def compute_signature_letter(avg):
        if avg < 3.0: return "A"
        elif avg > 3.0: return "R"
        else: return "B"

    sim_signature = f"{compute_signature_letter(social_avg)}-{compute_signature_letter(internal_avg)}-{compute_signature_letter(mind_avg)}"

    # Construct polar layout grid
    GAP_SIZE = 2
    grouped = df.groupby("Category", sort=False)

    positions = []
    values = []
    labels = []
    colors = []
    gap_angles = []

    score_colors = {
        1: "#ff6188",  # Red
        2: "#fc9867",  # Orange
        3: "#ffd866",  # Yellow
        4: "#a9dc76",  # Green
        5: "#78dce8"   # Cyan
    }

    current_pos = 0
    category_limits = {}

    for cat_name, group in grouped:
        start_pos = current_pos
        for _, row in group.iterrows():
            positions.append(current_pos)
            # Kinetic Volume Math: Active energy = height
            height = 6 - row["Score"]
            values.append(height)
            labels.append(row["Trait"])
            colors.append(score_colors[row["Score"]])
            current_pos += 1
        
        category_limits[cat_name] = (start_pos, current_pos - 1)
        current_pos += GAP_SIZE

    total_slots = current_pos
    bar_width = 2 * np.pi / total_slots
    angles = [p * bar_width for p in positions]
    gap_angles = [(p + GAP_SIZE / 2) * bar_width for p in [category_limits[c][1] for c in category_limits]]

    # Initialize Canvas
    fig = plt.figure(figsize=(10, 10), facecolor="#2d2a2e")
    ax = fig.add_axes([0.15, 0.15, 0.7, 0.7], projection="polar")
    ax.set_facecolor("#2d2a2e")

    THETA_OFFSET_DEG = 120
    ax.set_theta_zero_location("N", offset=THETA_OFFSET_DEG) 
    ax.set_theta_direction(-1)

    INNER_RADIUS = 2.0
    ax.set_ylim(0, 5 + INNER_RADIUS + 0.2)

    # Plot Bars
    bars = ax.bar(
        angles, values, width=bar_width * 0.85, bottom=INNER_RADIUS, 
        color=colors, edgecolor="#2d2a2e", linewidth=1.2, alpha=0.95, zorder=2
    )
    ax.axis("off")

    # Rotate & Align Outer Labels
    for angle, label, val in zip(angles, labels, values):
        angle_custom_deg = np.rad2deg(angle)
        angle_screen_deg = (90 + THETA_OFFSET_DEG) - angle_custom_deg
        angle_screen_deg = (angle_screen_deg + 180) % 360 - 180
        rotation_angle = angle_screen_deg
        
        if rotation_angle > 90:
            rotation_angle -= 180
            alignment = "right"
        elif rotation_angle < -90:
            rotation_angle += 180
            alignment = "right"
        else:
            alignment = "left"
            
        ax.text(
            x=angle, y=INNER_RADIUS + val + 0.12, s=label, 
            ha=alignment, va="center", rotation=rotation_angle, 
            rotation_mode="anchor", fontsize=9, fontweight="semibold", color="#fcfcfa"
        )

    # Dividers
    for gap_ang in gap_angles:
        ax.plot([gap_ang, gap_ang], [INNER_RADIUS, 5 + INNER_RADIUS], color="#403e41", linestyle=":", linewidth=1.2, zorder=1)

    # Category Arcs & Labels
    for cat_name, (start_idx, end_idx) in category_limits.items():
        start_angle = start_idx * bar_width
        end_angle = end_idx * bar_width
        mid_angle = (start_angle + end_angle) / 2
        
        arc_radius = INNER_RADIUS - 0.2
        arc_angles = np.linspace(start_angle, end_angle, 100)
        ax.plot(arc_angles, [arc_radius] * 100, color="#727072", linewidth=1.5, alpha=0.5, zorder=1)
        
        cat_custom_deg = np.rad2deg(mid_angle)
        cat_screen_deg = (90 + THETA_OFFSET_DEG) - cat_custom_deg
        cat_rotation = cat_screen_deg + 90
        cat_rotation = (cat_rotation + 180) % 360 - 180
        if cat_rotation > 90: cat_rotation -= 180
        elif cat_rotation < -90: cat_rotation += 180
            
        ax.text(
            x=mid_angle, y=INNER_RADIUS - 0.65, s=cat_name.upper(), 
            ha="center", va="center", rotation=cat_rotation, 
            fontsize=10, fontweight="bold", color="#ab9df2"
        )

    # Center Hub
    center_angles = np.linspace(0, 2 * np.pi, 200)
    ax.fill_between(center_angles, 0, 1.0, color="#1e1c1e", zorder=3)
    ax.plot(center_angles, [1.0] * 200, color="#5b595c", linewidth=1.2, zorder=4)

    # Center Text
    ax.text(0.5, 0.525, profile_name.upper(), transform=ax.transAxes, color="#fcfcfa", fontsize=10.5, fontweight="bold", ha="center", va="center", zorder=5)
    sig_letters = sim_signature.split("-")
    letter_colors = {"A": "#ff6188", "R": "#78dce8", "B": "#ffd866"}
    positions_x = {"social_letter": 0.464, "divider_left": 0.482, "internal_letter": 0.500, "divider_right": 0.518, "mind_letter": 0.536}

    ax.text(positions_x["social_letter"], 0.468, sig_letters[0], transform=ax.transAxes, color=letter_colors[sig_letters[0]], fontsize=9.5, fontweight="black", ha="center", va="center", zorder=5)
    ax.text(positions_x["divider_left"], 0.468, "-", transform=ax.transAxes, color="#5b595c", fontsize=9, fontweight="bold", ha="center", va="center", zorder=5)
    ax.text(positions_x["internal_letter"], 0.468, sig_letters[1], transform=ax.transAxes, color=letter_colors[sig_letters[1]], fontsize=9.5, fontweight="black", ha="center", va="center", zorder=5)
    ax.text(positions_x["divider_right"], 0.468, "-", transform=ax.transAxes, color="#5b595c", fontsize=9, fontweight="bold", ha="center", va="center", zorder=5)
    ax.text(positions_x["mind_letter"], 0.468, sig_letters[2], transform=ax.transAxes, color=letter_colors[sig_letters[2]], fontsize=9.5, fontweight="black", ha="center", va="center", zorder=5)

    # Concentric circles
    grid_vals = [1, 2, 3, 4, 5]
    grid_angles = np.linspace(0, 2 * np.pi, 200)
    for g in grid_vals:
        ax.plot(grid_angles, [INNER_RADIUS + g] * 200, color="#727072", linestyle="--", linewidth=0.5, alpha=0.25, zorder=1)

    reference_gap_angle = gap_angles[-1]
    for g in grid_vals:
        ax.text(reference_gap_angle, INNER_RADIUS + g, str(6 - g), color="#727072", fontsize=8, fontweight="bold", ha="center", va="center", zorder=2)

    # Save
    output_image_name = f"sim30_{profile_name.lower().replace(' ', '_')}.png"
    plt.savefig(output_image_name, dpi=300, facecolor=fig.get_facecolor(), edgecolor='none')
    print(f"    [+] Saved: '{output_image_name}'")
    
    if show_plot:
        plt.show()
    else:
        plt.close(fig)

# ==============================================================================
# MAIN BATCH PROCESSING EXECUTIVE
# ==============================================================================
if __name__ == "__main__":
    # Ensure profile.txt exists as a template
    if not os.path.exists("profile.txt"):
        print("[*] 'profile.txt' not found. Generating default template...")
        with open("profile.txt", "w", encoding="utf-8") as f:
            f.write(DEFAULT_TEMPLATE)
        print("[+] 'profile.txt' created successfully as a template.")

    # Determine files to process
    files_to_process = []

    if len(sys.argv) > 1:
        # If user explicitly passed specific files in command line
        files_to_process = [f for f in sys.argv[1:] if os.path.exists(f)]
    else:
        # Scan folder for any custom .txt files, ignoring the profile.txt template
        all_files = [f for f in os.listdir(".") if f.endswith(".txt")]
        files_to_process = [f for f in all_files if f.lower() != "profile.txt"]

    if not files_to_process:
        print("[*] No custom profile .txt files found to process.")
        print("    Please create a copy of 'profile.txt' (e.g., 'joker.txt'), edit the scores, and run again.")
        sys.exit(0)

    print(f"[*] Found {len(files_to_process)} profile(s) to process: {', '.join(files_to_process)}")
    print("=" * 60)

    # Process all detected files
    # Only show the plot window dynamically if we are processing a single specific file
    is_single_file_run = (len(files_to_process) == 1)
    
    for file_path in files_to_process:
        generate_chart(file_path, show_plot=is_single_file_run)
        
    print("=" * 60)
    print("[+] All profiles processed successfully.")
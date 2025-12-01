import matplotlib.pyplot as plt
import seaborn as sns
import pandas as pd
import numpy as np
import os

def generate_plots():
    output_dir = "analytics_plots"
    if not os.path.exists(output_dir):
        os.makedirs(output_dir)

    # Set style
    sns.set_theme(style="whitegrid")
    
    # 1. Bar Graph: Case Type Distribution
    case_types = ['HER2+', 'Triple Negative', 'Luminal A', 'Luminal B', 'HER2+ Residual']
    counts = [45, 30, 25, 15, 9]
    
    plt.figure(figsize=(10, 6))
    sns.barplot(x=case_types, y=counts, palette="viridis")
    plt.title("Distribution of Breast Cancer Subtypes in RCPs", fontsize=14)
    plt.ylabel("Number of Cases")
    plt.xlabel("Subtype")
    plt.savefig(f"{output_dir}/case_distribution_bar.png")
    plt.close()

    # 2. Thermal Graph (Heatmap): Compliance by Guideline Category
    # Rows: Guidelines, Cols: Month
    # Values: Compliance Rate (0-100)
    guidelines = ['HER2+ Tx', 'TNBC Tx', 'Surgery', 'Radiotherapy', 'Genetic Testing']
    months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
    data = np.random.randint(70, 100, size=(5, 6))
    # Introduce some "issues"
    data[0, 2] = 55 # Dip in HER2 compliance in March
    data[4, 4] = 60 # Dip in Genetic Testing in May

    plt.figure(figsize=(10, 6))
    sns.heatmap(data, annot=True, fmt="d", cmap="RdYlGn", xticklabels=months, yticklabels=guidelines)
    plt.title("Compliance Heatmap (Thermal Graph) by Guideline Category", fontsize=14)
    plt.xlabel("Month")
    plt.ylabel("Guideline Domain")
    plt.savefig(f"{output_dir}/compliance_heatmap.png")
    plt.close()

    # 3. Line Graph: Compliance Trend Over Time
    dates = pd.date_range(start="2024-01-01", periods=12, freq="M")
    compliance_rates = [75, 78, 82, 80, 85, 88, 87, 90, 92, 91, 94, 95]
    
    plt.figure(figsize=(10, 6))
    sns.lineplot(x=dates, y=compliance_rates, marker="o", linewidth=2.5, color="#3b82f6")
    plt.title("Overall System Compliance Rate Trend (2024)", fontsize=14)
    plt.ylabel("Compliance Rate (%)")
    plt.xlabel("Date")
    plt.ylim(60, 100)
    plt.savefig(f"{output_dir}/compliance_trend_line.png")
    plt.close()

    # 4. Pie Chart: Overall Status
    labels = ['Compliant', 'Non-Compliant (Minor)', 'Non-Compliant (Critical)']
    sizes = [79, 15, 6]
    colors = ['#10b981', '#f59e0b', '#ef4444']
    
    plt.figure(figsize=(8, 8))
    plt.pie(sizes, labels=labels, colors=colors, autopct='%1.1f%%', startangle=140, explode=(0.1, 0, 0))
    plt.title("Overall Compliance Status Distribution", fontsize=14)
    plt.savefig(f"{output_dir}/compliance_pie.png")
    plt.close()

    print(f"Plots generated in {output_dir}/")

if __name__ == "__main__":
    generate_plots()

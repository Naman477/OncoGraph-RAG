import matplotlib.pyplot as plt
import networkx as nx
import json
import os

def visualize_graph():
    data_path = "backend/data/guidelines_kb.json"
    output_path = "knowledge_graph.png"
    
    if not os.path.exists(data_path):
        print("Data file not found!")
        return

    # Build Graph
    G = nx.DiGraph()
    with open(data_path, 'r') as f:
        data = json.load(f)

    node_colors = []
    
    for item in data:
        g_id = item['id']
        G.add_node(g_id, label=g_id, type='guideline')
        
        for node_name in item['nodes']:
            n_id = node_name
            G.add_node(n_id, label=n_id, type='concept')
            G.add_edge(g_id, n_id)
            
            # Connect concepts within the same guideline
            for other in item['nodes']:
                if node_name != other:
                    G.add_edge(node_name, other, style='dashed')

    # Layout
    pos = nx.spring_layout(G, k=0.5, iterations=50)
    
    plt.figure(figsize=(15, 10))
    
    # Draw nodes
    guidelines = [n for n, d in G.nodes(data=True) if d.get('type') == 'guideline']
    concepts = [n for n, d in G.nodes(data=True) if d.get('type') == 'concept']
    
    nx.draw_networkx_nodes(G, pos, nodelist=guidelines, node_color='#ef4444', node_size=2000, label="Guidelines")
    nx.draw_networkx_nodes(G, pos, nodelist=concepts, node_color='#3b82f6', node_size=1000, label="Concepts")
    
    # Draw edges
    nx.draw_networkx_edges(G, pos, edge_color='#94a3b8', arrows=True, arrowsize=20)
    
    # Labels
    nx.draw_networkx_labels(G, pos, font_size=8, font_color='black', font_weight='bold')
    
    plt.title("OncoGraph-RAG: Breast Cancer Knowledge Graph", fontsize=16)
    plt.legend()
    plt.axis('off')
    
    plt.savefig(output_path, dpi=300, bbox_inches='tight')
    print(f"Graph saved to {output_path}")

if __name__ == "__main__":
    visualize_graph()

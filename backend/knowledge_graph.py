import networkx as nx
import json
import os

class MedicalKnowledgeGraph:
    def __init__(self, data_path: str):
        self.graph = nx.DiGraph()
        self.load_data(data_path)

    def load_data(self, data_path: str):
        if not os.path.exists(data_path):
            print(f"Warning: Data path {data_path} not found.")
            return

        with open(data_path, 'r') as f:
            data = json.load(f)

        for item in data:
            # Add Guideline Node
            g_id = item['id']
            self.graph.add_node(g_id, type="guideline", label=item['topic'], info=item)

            # Add Concept Nodes and Edges
            for node_name in item['nodes']:
                # Normalize node name
                n_id = node_name.lower().strip()
                if not self.graph.has_node(n_id):
                    self.graph.add_node(n_id, type="concept", label=node_name)
                
                # Edge from Guideline to Concept (contains)
                self.graph.add_edge(g_id, n_id, relation="mentions")
                
                # Create edges between concepts in the same guideline (co-occurrence/related)
                # This is a simplified approach. In a real KG, relations would be specific.
                for other_node in item['nodes']:
                    other_id = other_node.lower().strip()
                    if n_id != other_id:
                        self.graph.add_edge(n_id, other_id, relation="related_in_guideline")

    def get_related_concepts(self, concept: str):
        concept_id = concept.lower().strip()
        if concept_id in self.graph:
            return list(self.graph.neighbors(concept_id))
        return []

    def find_path(self, start_concept: str, end_concept: str):
        try:
            return nx.shortest_path(self.graph, start_concept.lower(), end_concept.lower())
        except nx.NetworkXNoPath:
            return None
        except nx.NodeNotFound:
            return None

    def get_guidelines_for_concepts(self, concepts: list[str]):
        """Find guidelines that mention the most number of these concepts."""
        guideline_scores = {}
        for concept in concepts:
            c_id = concept.lower().strip()
            if self.graph.has_node(c_id):
                neighbors = self.graph.predecessors(c_id) # Guidelines point to concepts
                for n in neighbors:
                    if self.graph.nodes[n].get('type') == 'guideline':
                        guideline_scores[n] = guideline_scores.get(n, 0) + 1
        
        # Sort by score
        sorted_guidelines = sorted(guideline_scores.items(), key=lambda x: x[1], reverse=True)
        return [self.graph.nodes[g_id]['info'] for g_id, score in sorted_guidelines]

# Usage Example
# kg = MedicalKnowledgeGraph("data/guidelines_kb.json")
# print(kg.get_related_concepts("HER2+"))

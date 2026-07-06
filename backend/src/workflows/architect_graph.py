from langgraph.graph import (StateGraph,END)
from src.workflows.state import (ArchitectState)
from src.agents.requirement_agent import (RequirementAgent)
from src.agents.architecture_agent import (ArchitectureAgent)
from src.agents.database_agent import (DatabaseAgent)
from src.agents.api_contract_agent import (APIContractAgent)
from src.agents.roadmap_agent import (RoadmapAgent)
from src.agents.report_agent import (ReportAgent)
from src.agents.diagram_agent import (DiagramAgent)
from src.agents.cost_estimation_agent import (CostEstimationAgent)
from src.agents.architecture_comparison_agent import (ArchitectureComparisonAgent)
from src.agents.clarification_agent import (ClarificationAgent)
from src.agents.rag_agent import (RAGAgent)
from src.agents.security_review_agent import (SecurityReviewAgent)
from src.agents.performance_review_agent import (PerformanceReviewAgent)
from src.agents.cost_review_agent import (CostReviewAgent)
from src.agents.final_review_agent import (FinalReviewAgent)
from src.agents.architecture_fix_agent import (ArchitectureFixAgent)
from src.agents.engineering_planning_agent import (EngineeringPlanningAgent)
from src.agents.code_generation_agent import (CodeGenerationAgent)
from src.services.project_generator import (ProjectGenerator)
from src.services.export_service import (ExportService)
from src.models.generation_result import (GenerationResult)

MAX_REVISIONS = 3

def requirement_node(state: ArchitectState):
    agent = RequirementAgent()
    result = agent.analyze(state["requirement"])
    return {"requirement_analysis": result}

def architecture_node(state: ArchitectState):
    agent = ArchitectureAgent()
    result = agent.generate_architecture(state["requirement_analysis"], state["architecture_comparison"],  state["retrieved_knowledge"])
    return {"architecture_design": result}
    
def database_node(state: ArchitectState):
    agent = DatabaseAgent()
    result = agent.generate_database_design(state["architecture_design"])
    return {"database_design": result}

def api_node(state: ArchitectState):
    agent = APIContractAgent()
    result = agent.generate_api_contracts(state["architecture_design"],state["database_design"])
    return {"api_design": result}
    
def roadmap_node(state: ArchitectState):
    agent = RoadmapAgent()
    result = agent.generate_roadmap(
        state["architecture_design"],
        state["database_design"],
        state["api_design"]
    )
    return {"roadmap_design": result}

def report_node(state: ArchitectState):
    agent = ReportAgent()
    result = agent.generate_report(
        state["requirement_analysis"],
        state["architecture_design"],
        state["database_design"],
        state["api_design"],
        state["roadmap_design"]
    )
    return {"report": result}

def diagram_node(state: ArchitectState):
    agent = DiagramAgent()
    path = agent.generate(state["architecture_design"])
    return {"diagram_path": path}

def cost_node(state: ArchitectState):
    agent = CostEstimationAgent()
    result = agent.estimate(
        state["architecture_design"],
        state["roadmap_design"]
    )
    return {"cost_estimation": result}

def architecture_comparison_node(state: ArchitectState):
    agent = ArchitectureComparisonAgent()
    result = agent.compare(state["requirement_analysis"])
    return {"architecture_comparison": result}

def clarification_node(state: ArchitectState):
    agent = ClarificationAgent()
    result = agent.generate_questions(state["requirement_analysis"])
    return {"clarification": result}

def rag_node(state: ArchitectState):
    agent = RAGAgent()
    context = (agent.retrieve(state["requirement_analysis"]))
    return {"retrieved_knowledge":context}

def security_review_node(state: ArchitectState):
    agent = SecurityReviewAgent()
    result = agent.review(state["architecture_design"])
    return {"security_review": result}
    
def performance_review_node(state: ArchitectState):
    agent = PerformanceReviewAgent()
    result = agent.review(state["architecture_design"])
    return {"performance_review": result}
    
def cost_review_node(state: ArchitectState):
    agent = CostReviewAgent()
    result = agent.review(state["architecture_design"])
    return {"cost_review": result}
    
def final_review_node(state: ArchitectState):
    agent = FinalReviewAgent()
    result = agent.review(
        state["architecture_design"],
        state["security_review"],
        state["performance_review"],
        state["cost_review"]
    )
    return {"final_review": result}

def architecture_fix_node(state: ArchitectState):
    agent = ArchitectureFixAgent()
    improved_architecture = (
        agent.improve_architecture(
            state["architecture_design"],
            state["security_review"],
            state["performance_review"],
            state["cost_review"],
            state["final_review"]
        )
    )
    revision_count = (state.get("architecture_revision_count",0) + 1)
    return {"architecture_design":improved_architecture,"architecture_revision_count":revision_count}
    
def review_router(state: ArchitectState):
    approved = (state["final_review"].approved)
    revisions = (state.get("architecture_revision_count",0))
    if approved:
        return "approved"

    if revisions >= MAX_REVISIONS:
        return "approved"

    return "fix"

def engineering_plan_node(state: ArchitectState):
    agent = (EngineeringPlanningAgent())
    result = (agent.generate_plan(state["architecture_design"],state["database_design"],state["api_design"]))

    return {"engineering_plan": result}

def code_generation_node(state: ArchitectState):
    print("=" * 80)
    print("CODE GENERATION BLUEPRINT")
    print("=" * 80)
    print(result.model_dump_json(indent=2))
    agent = CodeGenerationAgent()
    result = (agent.generate_blueprint(state["architecture_design"],state["database_design"],state["api_design"],state["engineering_plan"]))
    generator = ProjectGenerator()
    project_path = generator.generate(result)
    markdown_path = ExportService.save_markdown(result.model_dump_json(indent=4),result.project_name)
    json_path = ExportService.save_json(result.model_dump(),result.project_name)
    zip_path = ExportService.export_project(project_path.name)
    generation = GenerationResult(
        project_path=str(project_path),
        zip_path=str(zip_path),
        markdown_path=str(markdown_path),
        json_path=str(json_path)
    )
    return {
        "generated_project": result,
        "generation_result": generation
    }
    
workflow = StateGraph(ArchitectState)

workflow.add_node("requirement",requirement_node)
workflow.add_node("architecture",architecture_node)
workflow.add_node("security_review",security_review_node)
workflow.add_node("performance_review",performance_review_node)
workflow.add_node("cost_review",cost_review_node)
workflow.add_node("final_review",final_review_node)
workflow.add_node("database",database_node)
workflow.add_node("api",api_node)
workflow.add_node("roadmap",roadmap_node)
workflow.add_node("report",report_node)
workflow.add_node("diagram",diagram_node)
workflow.add_node("cost",cost_node)
workflow.add_node("architecture_comparison",architecture_comparison_node)
workflow.add_node("clarification",clarification_node)
workflow.add_node("rag",rag_node)
workflow.add_node("architecture_fix",architecture_fix_node)
workflow.add_node("engineering_plan",engineering_plan_node)
workflow.add_node("code_generation",code_generation_node)

workflow.set_entry_point("requirement")

workflow.add_edge("requirement","clarification")
workflow.add_edge("clarification","architecture_comparison")
workflow.add_edge("architecture_comparison","rag")
workflow.add_edge("rag","architecture")
workflow.add_edge("architecture","security_review")
workflow.add_edge("security_review","performance_review")
workflow.add_edge("performance_review","cost_review")
workflow.add_edge("cost_review","final_review")
workflow.add_conditional_edges("final_review",review_router,{"approved": "database","fix": "architecture_fix"})
workflow.add_edge("architecture_fix","security_review")
workflow.add_edge("database","api")
workflow.add_edge("api","engineering_plan")
workflow.add_edge("engineering_plan","code_generation")
workflow.add_edge("code_generation","roadmap")
workflow.add_edge("roadmap","report")
workflow.add_edge("report","cost")
workflow.add_edge("cost","diagram")
workflow.add_edge("diagram",END)

graph = workflow.compile()

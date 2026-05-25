from langchain_groq import ChatGroq
from ..core.config import settings
from ..prompts.log_prompts import LOG_ANALYSIS_PROMPT
from ..utils.text_splitter import split_logs

class LogAnalyzerAgent:
    def __init__(self):
        self.llm = ChatGroq(
            api_key=settings.api_key, 
            model_name=settings.default_model
        )

    async def analyze_logs(self, log_text: str) -> str:
        """Analyze logs by splitting and processing each chunk"""
        chunks = split_logs(log_text)
        combined_analysis = []

        for chunk in chunks:
            formatted_prompt = LOG_ANALYSIS_PROMPT.format(log_data=chunk)
            result = await self.llm.ainvoke(formatted_prompt)
            combined_analysis.append(result.content)
        
        return "\n\n".join(combined_analysis)

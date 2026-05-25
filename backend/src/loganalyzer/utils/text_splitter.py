from langchain_text_splitters import RecursiveCharacterTextSplitter

def split_logs(log_text: str, chunk_size: int = 2000, chunk_overlap: int = 200):
    """Split log text into manageable chunks"""
    splitter = RecursiveCharacterTextSplitter(chunk_size=chunk_size, chunk_overlap=chunk_overlap)
    return splitter.split_text(log_text)

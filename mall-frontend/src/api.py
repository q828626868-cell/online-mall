from fastapi import FastAPI
from langchain_community.llms import Ollama
from langchain_community.document_loaders import TextLoader
from langchain_community.vectorstores import Chroma
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain.chains import RetrievalQA

app = FastAPI()

loader = TextLoader("docs/company.txt")
documents = loader.load()

embedding = HuggingFaceEmbeddings()

db = Chroma.from_documents(documents, embedding)

retriever = db.as_retriever()

llm = Ollama(model="llama3")

qa = RetrievalQA.from_chain_type(
    llm=llm,
    retriever=retriever
)

@app.get("/chat")
def chat(msg: str):

    result = qa.invoke(msg)

    return {"answer": result["result"]}
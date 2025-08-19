import requests
import json

url = 'http://localhost:11434/api/generate'
payload = {
    "model": "llama3",
    "prompt": "Write a short poem about AI."
}
headers = {'Content-Type': 'application/json'}

response = requests.post(url, json=payload, headers=headers)

full_text = ""

# Ollama streams multiple JSON lines
for line in response.text.splitlines():
    if line.strip():  # ignore empty lines
        data = json.loads(line)
        full_text += data.get("response", "")

print(full_text)

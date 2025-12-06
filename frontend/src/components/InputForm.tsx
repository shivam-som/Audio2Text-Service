import { useState } from "react";
import api from "../services/api";

export default function InputForm() {
  const [audioUrl, setAudioUrl] = useState("");
  const [response, setResponse] = useState("");

  const handleSubmit = async () => {
    const res = await api.post("/transcription", { audioUrl });
    setResponse(res.data.id);
  };

  return (
    <div>
      <input
        value={audioUrl}
        onChange={(e) => setAudioUrl(e.target.value)}
        placeholder="Enter audio URL"
        className="border p-2 w-80"
      />
      <button onClick={handleSubmit} className="bg-blue-600 text-white px-4 py-2 ml-2">
        Submit
      </button>

      {response && <p className="mt-4">Transcription ID: {response}</p>}
    </div>
  );
}

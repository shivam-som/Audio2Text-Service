import { useEffect, useState } from "react";
import api from "../services/api";

export default function useTranscriptions() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/transcription").then((res) => {
      setData(res.data);
      setLoading(false);
    });
  }, []);

  return { data, loading };
}

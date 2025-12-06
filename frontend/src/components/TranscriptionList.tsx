import useTranscriptions from "../hooks/useTranscriptions";

export default function TranscriptionList() {
  const { data, loading } = useTranscriptions();

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      {data.map((t: any) => (
        <div key={t._id} className="border p-3 mb-3 rounded">
          <p><strong>URL:</strong> {t.audioUrl}</p>
          <p><strong>Text:</strong> {t.transcription}</p>
          <p className="text-sm text-gray-500">{t.createdAt}</p>
        </div>
      ))}
    </div>
  );
}

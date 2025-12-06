import TranscriptionList from "../components/TranscriptionList";

export default function TranscriptionsPage() {
  return (
    <div className="p-10">
      <h2 className="text-2xl font-bold mb-6">Recent Transcriptions</h2>
      <TranscriptionList />
    </div>
  );
}

db.transcriptions.createIndex({ createdAt: 1 });
db.transcriptions.createIndex({ createdAt: 1, source: 1 });

print("Indexes created");

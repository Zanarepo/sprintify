
const FeedbackCard = ({ doc, currentUserId, onFeedbackSaved }) => {
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [existing, setExisting] = useState([]);
  const [saving, setSaving] = useState(false);

  // Load existing feedback for this document
  useEffect(() => {
    const load = async () => {
      const { data, error } = await supabase
        .from('feedback')
        .select(`
          id,
          comment,
          rating,
          created_at,
          users!feedback_user_id_fkey (email)
        `)
        .eq('strategy_id', doc.id)
        .order('created_at', { ascending: false });

      if (!error) setExisting(data ?? []);
    };
    load();
  }, [doc.id]);

  const submit = async () => {
    if (!comment.trim() || !currentUserId) return;
    setSaving(true);
    try {
      const { error } = await supabase.from('feedback').insert({
        strategy_id: doc.id,
        user_id: Number(currentUserId),
        comment,
        rating,
      });
      if (error) throw error;
      setComment('');
      setRating(5);
      onFeedbackSaved();
    } catch (e) {
      alert('Failed to save feedback: ' + e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="border rounded-lg bg-white shadow-sm p-5 flex flex-col h-full">
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-gray-800 truncate">
          {doc.product_name} (v{doc.version})
        </h3>
        <p className="text-sm text-gray-600">
          Author: <span className="font-medium">{doc.author}</span>{' '}
          {doc.author_email && <span className="text-xs">({doc.author_email})</span>}
        </p>
        <p className="text-xs text-gray-500 mt-1">
          {new Date(doc.created_at).toLocaleDateString()}
        </p>
      </div>

      {/* Existing feedback */}
      {existing.length > 0 && (
        <div className="mt-4 space-y-2 max-h-40 overflow-y-auto">
          {existing.map((f) => (
            <div key={f.id} className="border-l-4 border-indigo-500 pl-3 text-sm">
              <p className="font-medium">{f.users?.email ?? '—'}</p>
              <p className="italic">"{f.comment}"</p>
              <p className="text-xs text-gray-500">
                Rating: {f.rating} stars – {new Date(f.created_at).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Add new feedback */}
      {currentUserId && (
        <div className="mt-4 space-y-2">
          <textarea
            rows={2}
            placeholder="Write your feedback…"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-indigo-500"
          />
          <div className="flex items-center gap-2">
            <select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="border rounded p-1"
            >
              {[1, 2, 3, 4, 5].map((v) => (
                <option key={v} value={v}>
                  {v} stars
                </option>
              ))}
            </select>
            <button
              onClick={submit}
              disabled={saving || !comment.trim()}
              className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:opacity-50"
            >
              {saving ? 'Saving…' : 'Send'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
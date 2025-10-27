import React, { useEffect, useState } from "react";
import { supabase } from "../../supabaseClient";

export default function ProductStrategyDashboard() {
  const [documents, setDocuments] = useState([]);
  const [filteredDocs, setFilteredDocs] = useState([]);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [relatedData, setRelatedData] = useState({});
  const [feedbacks, setFeedbacks] = useState([]);
  const [feedbackComment, setFeedbackComment] = useState("");
  const [feedbackRating, setFeedbackRating] = useState(5);
  const [loading, setLoading] = useState(false);

  // Search & Filter state
  const [searchName, setSearchName] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // Pagination state
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(1);

  // Fetch all documents once
  useEffect(() => {
    fetchDocuments();
  }, []);

  // Filter documents dynamically on the client side
  useEffect(() => {
    const filtered = documents.filter((doc) => {
      if (!doc.users?.full_name) return false; // Skip unnamed users
      if (searchName && !doc.users.full_name.toLowerCase().includes(searchName.toLowerCase())) return false;
      if (startDate && new Date(doc.created_at) < new Date(startDate)) return false;
      if (endDate && new Date(doc.created_at) > new Date(endDate)) return false;
      return true;
    });
    setTotalPages(Math.ceil(filtered.length / pageSize));
    setFilteredDocs(filtered.slice((page - 1) * pageSize, page * pageSize));
  }, [searchName, startDate, endDate, page, documents , pageSize]);

  async function fetchDocuments() {
    setLoading(true);
    const { data, error } = await supabase
      .from("product_strategy_documents")
      .select("*, users:user_id(full_name)")
      .order("created_at", { ascending: false });

    if (error) console.error(error);
    else setDocuments(data || []);
    setLoading(false);
  }

  async function fetchRelatedTables(docId) {
    setLoading(true);
    const tables = [
      "product_overview",
      "problem_statements",
      "solutions",
      "vision_mission",
      "competitor_comparison",
      "market_trends",
      "market_opportunity",
      "pestel_analysis",
      "competitoranalysis",
      "customer_segments",
      "customer_personas",
      "porters_five_forces",
      "swot_analysis",
      "go_to_market",
      "marketing_campaigns",
      "financial_projections",
      "risk_assessment",
      "roadmap",
      "kpis",
      "exit_strategy"
    ];

    const allData = {};

    for (let table of tables) {
      const { data, error } = await supabase
        .from(table)
        .select("*")
        .eq("strategy_id", docId);

      if (error) console.error(`Error fetching ${table}:`, error);
      else allData[table] = (data || []).map(({ id, user_id, strategy_id, ...rest }) => rest);
    }

    // Fetch feedback
    const { data: fbData, error: fbError } = await supabase
      .from("feedback")
      .select("*, users:user_id(full_name)")
      .eq("strategy_id", docId);

    if (fbError) console.error(fbError);
    else setFeedbacks(fbData || []);

    setRelatedData(allData);
    setLoading(false);
  }

  const handleOpen = async (doc) => {
    setSelectedDoc(doc);
    await fetchRelatedTables(doc.id);
  };

  const handleClose = () => {
    setSelectedDoc(null);
    setRelatedData({});
    setFeedbacks([]);
    setFeedbackComment("");
    setFeedbackRating(5);
  };

  const handleFeedbackSubmit = async () => {
    if (!feedbackComment) return;
    const { data, error } = await supabase
      .from("feedback")
      .insert([
        {
          strategy_id: selectedDoc.id,
          user_id: selectedDoc.user_id,
          comment: feedbackComment,
          rating: feedbackRating,
        },
      ])
      .select("*, users:user_id(full_name)");

    if (error) console.error(error);
    else setFeedbacks((prev) => [...prev, ...data]);

    setFeedbackComment("");
    setFeedbackRating(5);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen mt-24">
      {/* Search & Filter */}
      <div className="mb-6 flex flex-wrap gap-4 items-end">
        <input
          type="text"
          placeholder="Search by user full name"
          value={searchName}
          onChange={(e) => { setSearchName(e.target.value); setPage(1); }}
          className="border rounded-md p-2 w-64"
        />
        <input
          type="date"
          value={startDate}
          onChange={(e) => { setStartDate(e.target.value); setPage(1); }}
          className="border rounded-md p-2"
        />
        <input
          type="date"
          value={endDate}
          onChange={(e) => { setEndDate(e.target.value); setPage(1); }}
          className="border rounded-md p-2"
        />
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64 text-gray-600">
          Loading...
        </div>
      ) : (
        <>
          {/* Cards for filtered documents */}
          <h1 className="text-3xl font-bold mb-6 text-yellow-800">Product Strategy Documents</h1>
          <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {filteredDocs.map((doc) => (
              <div
                key={doc.id}
                onClick={() => handleOpen(doc)}
                className="border border-gray-200 rounded-2xl shadow hover:shadow-lg transition-all bg-white cursor-pointer p-5 hover:bg-gray-50"
              >
                <h2 className="font-semibold text-yellow-800 text-lg">
                  {doc.users?.full_name}
                </h2>
                <p className="text-gray-500 text-sm line-clamp-2 mt-1">
                  {doc.product_name || "No product name"}
                </p>
                <span className="text-xs text-gray-400 mt-2 block">
                  Version: {doc.version || 1} • Created:{" "}
                  {new Date(doc.created_at).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-6 gap-2">
            <button
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
              className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
            >
              Prev
            </button>
            <span className="px-3 py-1">{page} / {totalPages}</span>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
              className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
            >
              Next
            </button>
          </div>
        </>
      )}

      {/* Modal for full document */}
      {selectedDoc && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-start z-50 pt-10 overflow-y-auto mt-24">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-7xl p-6 relative">
            <button
              onClick={handleClose}
              className="absolute top-3 right-4 text-gray-500 hover:text-gray-700 text-2xl font-bold"
            >
              ×
            </button>

            <h1 className="text-2xl font-bold mb-4 border-b pb-2 text-yellow-800">
              {selectedDoc.users?.full_name} - {selectedDoc.product_name}
            </h1>

            {/* Render all related tables */}
            {Object.entries(relatedData).map(([tableName, rows]) => (
              <div key={tableName} className="mb-6">
                <h2 className="text-xl font-semibold mb-2 capitalize text-yellow-600">
                  {tableName.replace(/_/g, " ")}
                </h2>
                {rows.length ? (
                  <div className="overflow-x-auto">
                    <table className="table-auto border-collapse border border-gray-200 w-full text-left">
                      <thead>
                        <tr className="bg-yellow-800">
                          {Object.keys(rows[0]).map((col) => (
                            <th key={col} className="border px-3 py-1 text-sm text-white">
                              {col.replace(/_/g, " ")}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {rows.map((row, idx) => (
                          <tr
                            key={idx}
                            className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}
                          >
                            {Object.values(row).map((val, i) => (
                              <td key={i} className="border px-3 py-1 text-sm text-gray-700">
                                {val?.toString() || "-"}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">No data</p>
                )}
              </div>
            ))}

            {/* Feedback Section */}
            <div className="mt-8 border-t pt-4">
              <h2 className="text-xl font-semibold mb-3 text-gray-700">Feedback</h2>
              
              <div className="mb-4">
                <textarea
                  className="w-full border rounded-md p-2 mb-2"
                  rows={3}
                  placeholder="Add feedback..."
                  value={feedbackComment}
                  onChange={(e) => setFeedbackComment(e.target.value)}
                />
                <div className="flex items-center gap-3 mb-2">
                  <label className="text-gray-600">Rating:</label>
                  <select
                    value={feedbackRating}
                    onChange={(e) => setFeedbackRating(Number(e.target.value))}
                    className="border rounded-md p-1"
                  >
                    {[1,2,3,4,5].map((n) => <option key={n} value={n}>{n}</option>)}
                  </select>
                  <button
                    onClick={handleFeedbackSubmit}
                    className="bg-yellow-600 text-white px-4 py-1 rounded-md hover:bg-blue-700 transition"
                  >
                    Submit
                  </button>
                </div>
              </div>

              {feedbacks.length ? (
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {feedbacks.map((fb) => (
                    <div
                      key={fb.id}
                      className="border rounded-lg p-3 bg-gray-50 shadow-sm"
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-semibold text-gray-800">
                          {fb.users?.full_name || "User"}
                        </span>
                        <span className="text-sm text-gray-600">Rating: {fb.rating}</span>
                      </div>
                      <p className="text-gray-700 text-sm">{fb.comment}</p>
                      <p className="text-xs text-gray-400 mt-1">
                        {new Date(fb.created_at).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-sm">No feedback yet</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

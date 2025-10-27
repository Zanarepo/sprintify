import React, { useEffect, useState } from "react";
import { supabase } from "../../supabaseClient";

export default function ProductStrategyDashboard() {
  const [documents, setDocuments] = useState([]);
  const [expanded, setExpanded] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchDocuments();
  }, []);

  async function fetchDocuments() {
    setLoading(true);
    const { data, error } = await supabase
      .from("product_strategy_documents")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching product strategy documents:", error);
    } else {
      setDocuments(data || []);
    }
    setLoading(false);
  }

  const toggleExpand = (id) => {
    setExpanded(expanded === id ? null : id);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64 text-gray-600">
        Loading documents...
      </div>
    );
  }

  if (!documents.length) {
    return (
      <div className="flex justify-center items-center h-64 text-gray-600">
        No product strategy documents found.
      </div>
    );
  }

  return (
    <div className="p-6 grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {documents.map((doc) => (
        <div
          key={doc.id}
          className="border border-gray-200 rounded-2xl shadow hover:shadow-lg transition-all bg-white cursor-pointer"
        >
          <div
            onClick={() => toggleExpand(doc.id)}
            className="flex justify-between items-center p-4 border-b cursor-pointer"
          >
            <h2 className="font-semibold text-gray-800 text-lg">
              {doc.user_id ? `User: ${doc.user_id}` : "Unnamed User"}
            </h2>
            <span className="text-gray-500 text-sm">
              {expanded === doc.id ? "▲ Hide" : "▼ View"}
            </span>
          </div>

          {expanded === doc.id && (
            <div className="p-4 text-sm text-gray-700 space-y-3">
              {Object.entries(doc).map(([key, value]) => (
                <div key={key} className="border-t pt-2">
                  <div className="font-semibold capitalize text-gray-800">
                    {key.replaceAll("_", " ")}
                  </div>
                  <div className="whitespace-pre-wrap text-gray-600">
                    {value ? String(value) : "—"}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

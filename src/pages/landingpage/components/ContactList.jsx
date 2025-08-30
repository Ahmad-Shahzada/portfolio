import { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import Sectionwraper from "/src/components/Sectionwraper";
import { Link } from "react-router-dom";
import { FaTrash, FaArrowLeft } from "react-icons/fa";

export default function ContactList() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteStatus, setDeleteStatus] = useState({ loading: false, error: "" });

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:8000/api/contacts");
        setContacts(response.data.data);
      } catch (err) {
        setError("Failed to fetch contacts");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchContacts();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this contact?")) {
      setDeleteStatus({ loading: true, error: "" });
      
      try {
        await axios.delete(`http://127.0.0.1:8000/api/contacts/${id}`);
        // Remove the deleted contact from the state
        setContacts(contacts.filter(contact => contact.id !== id));
      } catch (err) {
        setDeleteStatus({
          loading: false,
          error: "Failed to delete contact"
        });
        console.error(err);
      } finally {
        setDeleteStatus(prev => ({ ...prev, loading: false }));
      }
    }
  };

  if (loading) {
    return (
      <div className="bg-white dark:bg-gradient-to-r from-[#0a0a0a] via-[#0d1b34] to-[#020202] min-h-screen flex items-center justify-center">
        <div className="text-white text-xl">Loading contacts...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white dark:bg-gradient-to-r from-[#0a0a0a] via-[#0d1b34] to-[#020202] min-h-screen flex items-center justify-center">
        <div className="text-red-500 text-xl">{error}</div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gradient-to-r from-[#0a0a0a] via-[#0d1b34] to-[#020202] min-h-screen">
      <Sectionwraper>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="pt-20 pb-10"
        >
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-500 to-purple-700 bg-clip-text text-transparent">
              Contact Messages
            </h1>
            <Link
              to="/"
              className="flex items-center px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition"
            >
              <FaArrowLeft className="mr-2" /> Back to Form
            </Link>
          </div>

          {deleteStatus.error && (
            <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg">
              {deleteStatus.error}
            </div>
          )}

          {contacts.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-gray-300 text-xl">No contacts found</p>
              <div className="mt-6">
                <Link
                  to="/"
                  className="inline-block px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-700 text-white font-semibold rounded-lg hover:bg-blue-600 transition"
                >
                  Create New Message
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {contacts.map((contact) => (
                <motion.div
                  key={contact.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-700 flex items-center justify-center text-white font-bold text-lg">
                      {contact.name.charAt(0)}
                    </div>
                    <div className="ml-4">
                      <h3 className="font-bold text-lg text-gray-800 dark:text-white">
                        {contact.name}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        {contact.email}
                      </p>
                    </div>
                  </div>
                  <div className="mb-4">
                    <p className="text-gray-700 dark:text-gray-300">
                      {contact.message}
                    </p>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {new Date(contact.created_at).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                    <button
                      onClick={() => handleDelete(contact.id)}
                      disabled={deleteStatus.loading}
                      className={`flex items-center px-3 py-1 text-sm rounded-lg ${
                        deleteStatus.loading
                          ? "bg-gray-400"
                          : "bg-red-500 hover:bg-red-600"
                      } text-white transition`}
                    >
                      <FaTrash className="mr-1" />
                      {deleteStatus.loading ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </Sectionwraper>
    </div>
  );
}
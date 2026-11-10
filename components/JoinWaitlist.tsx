"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useWaitlist } from "@/contexts/WaitlistContext";
import { easeOut } from "./motion/easings";

const JoinWaitlist = ({ className }: {id?:string, className?: string }) => {
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showModal, setShowModal] = useState(false);
  const { isSubmittedSuccessfully, setIsSubmittedSuccessfully } = useWaitlist();
  const reduce = useReducedMotion();

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [showModal]);

  const handleInitialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setShowModal(true);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/join-waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, firstName }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Thanks for joining the waitlist!");
        setEmail("");
        setFirstName("");
        setShowModal(false);
        setIsSubmittedSuccessfully(true);
      } else {
        setMessage(data.error || "Something went wrong. Please try again.");
      }
    } catch (error) {
      setMessage("Something went wrong. Please try again.");
      console.error(error);
    }

    setLoading(false);
  };

  return (
    <div className={`relative font-fustat ${className}`}>
      {isSubmittedSuccessfully ? (
        <div className="flex items-center justify-center p-5 rounded-xl bg-[#5D26FF] text-white text-lg">
          Thanks for joining the waitlist!
        </div>
      ) : (
        <form onSubmit={handleInitialSubmit}>
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 lg:p-5 bg-[#D7D7D780] rounded-xl text-[14px] lg:text-[16px]"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="absolute right-1 lg:right-2 inline-flex p-2 lg:p-3 rounded-xl top-1 lg:top-2 bg-[#5D26FF] text-white transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]"
          >
            {loading ? "Processing..." : "Get Early Access"}
          </button>
        </form>
      )}
      {message && !isSubmittedSuccessfully && <p className="mt-2 text-sm text-white">{message}</p>}

      {/* Modal */}
      <AnimatePresence>
      {showModal && (
        <motion.div
          className="fixed inset-0 bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: easeOut }}
        >
          <motion.div
            className="bg-white p-6 rounded-lg shadow-lg w-full max-w-sm mx-4"
            initial={reduce ? { opacity: 0 } : { opacity: 0, transform: "scale(0.96)" }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, transform: "scale(1)" }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, transform: "scale(0.96)" }}
            transition={{ duration: 0.25, ease: easeOut }}
          >
            <h2 className="text-xl font-bold mb-4 text-black">One last step</h2>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="First Name (optional)"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full p-3 mb-4 border border-gray-300 rounded-lg text-black"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-4 py-2 bg-[#5D26FF] text-white rounded-lg transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97]"
                >
                  {loading ? "Joining..." : "Join Waitlist"}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>
    </div>
  );
};

export default JoinWaitlist;

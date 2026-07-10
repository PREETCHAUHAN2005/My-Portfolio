import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="grid min-h-screen place-items-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="text-center"
      >
        <p className="font-display text-8xl font-semibold text-gradient md:text-9xl">
          404
        </p>
        <h1 className="mt-4 font-display text-2xl font-medium text-mist-100">
          You're outside the play zone.
        </h1>
        <p className="mt-2 text-mist-300">
          The blue zone is closing — rotate back to the lobby.
        </p>
        <Link to="/" className="btn-light mt-8">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Return to lobby
        </Link>
      </motion.div>
    </section>
  );
}

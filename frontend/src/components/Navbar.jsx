import { Link } from "react-router";
import { PlusIcon } from "lucide-react";

const Navbar = () => {
  return (
    <header className="bg-base-300 border-b border-base-content/10">
      {/* same width + padding as HomePage container */}
      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <h1 className="text-3xl font-bold text-primary font-mono tracking-tight m-0">
            ThinkBoard
          </h1>

          <Link to="/createpage" className="btn btn-primary flex items-center gap-2">
            <PlusIcon className="w-5 h-5" />
            <span>New Note</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;

import { FcSerialTasks } from "react-icons/fc";
import { Link } from 'react-router-dom';
import { MdAddToPhotos, MdSpaceDashboard } from "react-icons/md";
import { SiNginxproxymanager } from "react-icons/si";

const Header = () => {
    return (
        <div className="w-full h-full flex flex-row items-center justify-between shadow-lg lg:pt-0 bg-(--bg-main)">

            {/* Logo */}
            <div className="mt-0 flex flex-row justify-center items-center gap-2 pl-[20px]">
                <div className="p-2 lg:p-0 rounded">
                    <FcSerialTasks className="text-[30px] text-(--color-primary) lg:text-3xl transition-transform" />
                </div>

                <span className="lg:text-xl font-bold text-gray-800 sm:text-[16px]">
                    <span className="text-(--color-primary)">Task</span>{" "}
                    <span className="text-(--color-secondary)">Manager</span>
                </span>
            </div>

            <div className="flex flex-row gap-4 items-center pr-[20px] text-[var(--text-primary)]">

                <Link
                    to="/dashboard"
                    className="lg:w-full flex items-center gap-3 px-2 py-2 rounded-lg
                        cursor-pointer hover:bg-[var(--color-secondary)]
                        hover:text-[var(--text-inverse)]
                        transition-all duration-200 hover:shadow-sm"
                >
                    <MdSpaceDashboard className="text-[25px] lg:text-lg" />
                    <p className="lg:inline text-[15px] hidden">Dashboard</p>
                </Link>

                <Link
                    to="/add-task"
                    className="lg:w-full flex items-center gap-3 px-2 py-2 rounded-lg
               cursor-pointer hover:bg-[var(--color-secondary)]
               hover:text-[var(--text-inverse)]
               transition-all duration-200 hover:shadow-sm"
                >
                    <MdAddToPhotos className="text-[25px] lg:text-lg" />
                    <p className="lg:inline text-[15px] hidden">Add Task</p>
                </Link>

            </div>
        </div>
    );
};

export default Header;

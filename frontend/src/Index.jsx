import React, { useEffect, useState } from "react";

const Index = () => {
    // State for input box value
    const [value, setValue] = useState("");

    // State for fetched and newly added data
    const [data, setData] = useState([]);

    // Handle form submit
    const handleFormSubmit = async (e) => {
        e.preventDefault();

        const req = {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ data: value }),
        };

        try {
            const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/health`, req);
            const result = await res.json(); // Parse backend response

            // Add saved item directly to UI
            setData((prev) => [...prev, result.data]);

            // Clear input field
            setValue("");
        } catch (error) {
            console.log(error);
        }
    };

    // Fetch data on page load
    useEffect(() => {
        const getData = async () => {
            try {
                const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/health`);
                const result = await res.json(); // Parse backend response

                // Update state with fetched data
                setData(result.data);
            } catch (error) {
                console.log(error);
            }
        };

        getData();
    }, []);

    return (
        <main>
            {/* Header */}
            <header className="w-full h-[7vh] bg-yellow-500 flex items-center">
                <h1 className="font-semibold text-lg pl-4">Built by Zaid Mughal</h1>
            </header>

            {/* Main Content */}
            <section className="w-full h-[88vh] overflow-hidden">
                <div className="h-[88vh] overflow-y-scroll">

                    {/* Input Form */}
                        <form onSubmit={submit} className="flex items-center h-[80px] p-5 gap-1 font-mono justify-center" >
                        <input type="text" className="w-[300px] rounded-sm bg-gray-200 h-8 p-1 font-mono outline-none" onChange={(e) => setValue(e.target.value)} value={value} />
                        <button className="bg-teal-200 h-8 px-4 font-semibold rounded-sm shadow-sm font-mono" style={{ pointerEvents: value === "" ? "none" : "auto", cursor: value === "" ? "default" : "pointer", }}>Add</button>
                    </form>

                    {/* To-Do List */}
                    <div className="w-full flex flex-col gap-4 items-center">
                        {data.map((item) => (
                            <div className="flex flex-row gap-4 border w-[500px] p-1 rounded-sm items-center justify-between" key={item._id}              >
                                <p>{item.data}</p>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* Footer */}
            <footer className="w-full h-[5vh] bg-yellow-500 flex items-center">
                <h1 className="font-semibold text-sm pl-4">Built by Zaid Mughal</h1>
            </footer>
        </main>
    );
};

export default Index;

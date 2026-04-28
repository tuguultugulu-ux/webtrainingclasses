async function loadAlbums() {
    const list = document.getElementById("albumList");

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/albums");
        if (!response.ok) throw new Error("Network trash");

        const albums = await response.json();
        const filteredAlbums = albums.filter(album => album.id <= 20);

        list.innerHTML = "";
        filteredAlbums.map(album => {
            const li = document.createElement("li");
            li.className = `
                group relative bg-white border border-gray-100 rounded-3xl p-6 
                transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)] 
                hover:border-blue-100 hover:-translate-y-2 cursor-pointer overflow-hidden 
            `;

            li.innerHTML = `
                <div class="absolute -right-4 -top-4 w-24 h-24 bg-blue-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-0"></div>
                
                <div class="relative z-10">
                    <div class="flex items-center justify-between mb-6">
                        <span class="flex items-center justify-center w-10 h-10 bg-gray-50 text-gray-400 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 font-mono text-sm">
                            ${album.id.toString().padStart(2, '0')}
                        </span>
                        <div class="h-1.5 w-1.5 rounded-full bg-blue-400 group-hover:scale-[2] transition-transform duration-300"></div>
                    </div>
                    
                    <h3 class="text-lg font-bold text-gray-800 leading-tight group-hover:text-blue-900 transition-colors duration-300 mb-8 capitalize">
                        ${album.title}
                    </h3>
                    
                    <div class="flex items-center gap-2 pt-4 border-t border-gray-50 group-hover:border-blue-50 transition-colors duration-300">
                        <div class="w-2 h-2 rounded-full bg-gray-200 group-hover:bg-blue-200"></div>
                        <span class="text-[10px] font-bold uppercase tracking-widest text-gray-300 group-hover:text-blue-400">
                            User Ref: ${album.userId}
                        </span>
                    </div>
                </div>
            `;

            list.appendChild(li);
        });
    } catch (error) {
        console.error("Error loading albums:", error);
        list.innerHTML = `
            <div class="col-span-full text-center py-20 px-6 bg-red-50 rounded-[2rem] border border-red-100">
                <span class="text-red-500 font-semibold">Failed to fetch archives. Please check your connection and refresh.</span>
            </div>
        `;
    }
}

document.addEventListener('DOMContentLoaded', loadAlbums);

import React from "react";
// function Card(props) {   // aise krenge to props.username likhna pdega
// function Card({username, btnText}) {
function Card({username, btnText="visit me"}) {
    return (
        <div class="max-w-sm relative rounded-xl overflow-hidden shadow-lg">
            <img src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=500&q=80"
                alt="Profile"
                class="w-full h-64 object-cover" />

            <div class="absolute inset-0 bg-black/50"></div>

            <div class="absolute inset-0 flex flex-col justify-end p-4 text-white">
                <h2 class="text-lg font-semibold">{username}</h2>
                <p class="text-sm text-gray-200">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi, debitis?
                </p>
                <button class="mt-3 bg-black hover:bg-gray-800 text-white text-sm font-medium px-4 py-2 rounded-md flex items-center gap-2">
                    {btnText} →
                </button>
            </div>
        </div>

    )
}
export default Card
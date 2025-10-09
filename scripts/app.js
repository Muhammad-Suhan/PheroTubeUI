// -
function getTime(second) {
    const hour = parseInt(second / 3600);
    let remainingSecond = second % 3600;
    const minute = remainingSecond / 60;
    remainingSecond = remainingSecond % 60;
    return `${hour}h ${parseInt(minute)}m ${remainingSecond}s ago`
}
// load categories video
const loadCategoryVideos = (categoryId) => {
    fetch(`https://openapi.programming-hero.com/api/phero-tube/category/${categoryId}`)
        .then(res => res.json())
        .then(data => {
            // remove active class

            const categoryBtns = document.getElementsByClassName('category-btns');
            for (let btn of categoryBtns) {
                btn.classList.remove('active')
            }
            // add active class
            const btn = document.getElementById(`btn-${categoryId}`)
            btn.classList.add('active')
            videoContainer(data.category)
        })
}

const loadCategories = () => {
    fetch('https://openapi.programming-hero.com/api/phero-tube/categories')
        .then(response => response.json())
        .then(data => displayCategories(data.categories))
        .catch(error => console.log(error))
}
// Display categories
const displayCategories = (data) => {
    const categoriesContainer = document.getElementById('categories');
    data.forEach(item => {
        // categoriesButton.classList.add('border', 'btn', 'rounded-xl', 'py-2', 'px-4', 'w-', 'bg-red-50')
        const div = document.createElement('div');
        div.innerHTML = `
        <button onclick="loadCategoryVideos(${item.category_id})" id="btn-${item.category_id}" class="btn border rounded-lg py-2 px-4 category-btns">${item.category}</button>`
        categoriesContainer.append(div)
    })
}
// load videos
const loadVideo = (searchedText="") => {
    fetch(`https://openapi.programming-hero.com/api/phero-tube/videos?title=${searchedText}`)
        .then(response => response.json())
        .then(data => videoContainer(data.videos))
}

// loadDetails
const loadDetails2 = vidID => {
    fetch(`https://openapi.programming-hero.com/api/phero-tube/video/${vidID}`)
        .then(res => res.json())
        .then(data => showDetails(data.video))
        .catch(err => console.log(err))
}
// display videos
const videoContainer = (videos) => {
    const videoContainer = document.getElementById('video-container');
    videoContainer.innerHTML = "";
    if (videos.length == 0) {
        videoContainer.innerHTML = `
        <div class="text-center col-span-4">
            <div class="flex flex-col justify-center items-center gap-4">
                <div><img src="../resources/Icon.png" alt="noImage"/></div>
                <div class="text-2xl text-center font-bold">Oops!! Sorry, There is no content here</div>
            </div>
        </div>
        `;
        return;
    }
    videos.forEach(vid => {
        const vidId = vid.video_id

        const div = document.createElement('div');
        div.innerHTML = `
        <div class="relative">
            <img
            class="bg-cover w-full h-[200px] rounded-lg"
            src=${vid.thumbnail}
            alt="Shoes" />
            ${vid.others?.posted_date.length == 0
                ? "" :
                `<span class="bg-black text-xs inline-flex items-center py-1 text-white rounded-full absolute px-2 bottom-1 right-1">${getTime(vid.others?.posted_date)}</span>`
            }
            
        </div>
        <div class="my-4 mx-3 flex gap-2">
            <div class="relative">
                <img class="rounded-full bg-cover overflow-hidden w-12 h-12" src=${vid.authors[0].profile_picture}/>
            </div>
            <div>
                <h2 class="text-xl font-semibold">${vid.title}</h2>
                <div class="flex items-center gap-1">
                    <p class="text-gray-500">${vid.authors[0].profile_name}</p>
                    <span>${vid.authors[0].verified === true ? '<img class="w-5 h-5 bg-cover overflow-hidden" src="https://img.icons8.com/?size=48&id=D9RtvkuOe31p&format=png">' : ""}</span>
                </div>
                <p class="text-gray-500">${vid.others.views} views</p>
                <p>
                    <button onclick="loadDetails2('${vidId}')" class="btn btn-xs bg-red-500 text-white hover:bg-red-200 hover:text-black">Read more</button>
                </p>
            </div>
        </div>
        `;
        videoContainer.append(div)
    })

}
// show details
const  showDetails = (video) => {
    console.log(video);
    const modalBodyContainer = document.getElementById('modal-body');
    modalBodyContainer.innerHTML = `
        <img src="${video.thumbnail}" class="rounded overflow-hidden bg-cover mb-5" />
        <div class="flex items-center justify-between">
            <p class="font-semibold text-xl">${video.title}</p>
            <p class="bg-black text-white rounded-full px-3">${video.others.views} Views</p>
        </div>
        <p class="text-gray-500">${video.description}</p>
    `

    // way-1
    // document.getElementById('show-modal-btn').click();
    // way-2
    document.getElementById('customModal').showModal()
}

document.getElementById('Search-field').addEventListener('keyup', (e)=>{
    let searchedText = e.target.value;
    console.log(searchedText);
    loadVideo(searchedText)
})
// ------------------
loadCategories()
loadVideo()
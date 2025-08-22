document.addEventListener("DOMContentLoaded", function() {
    // 로딩되면 초기화한다
    AOS.init();


    const searchInput = document.getElementById("searchInput");
    const portfolioItems = document.querySelectorAll(".portfolio-item")

    searchInput.addEventListener("input", function() {
        // 검색창에 입력되면
        const searchTerm = this.value.toLowerCase();

        portfolioItems.forEach(item => {
            const title = item.querySelector("h4").textContent.toLowerCase();

            if(title.includes(searchTerm)) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        })
    });


    const filterButtons = document.querySelectorAll(".filter-btn");

    filterButtons.forEach((button) =>{
        button.addEventListener("click", function(){
            const filter = this.getAttribute("data-filter");

            portfolioItems.forEach((item) => {
                // || = shift + 원(W)표시
                if(filter === 'all' || item.getAttribute("data-category") === filter) {
                    item.style.display = "block";
                } else {
                    item.style.display = "none";
                }
            })
        })
    })
});
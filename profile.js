const wrapper = document.getElementById("wrapper");
const title =  document.getElementById("title");

function showKN()
{
    wrapper.style.transform = "translateY(0)";
    title.innerText="KỸ NĂNG";
}
function showTT()
{
    wrapper.style.transform= "translateY(-100%)";
    title.innerText= "THÀNH TỰU";
}
function showUT()
{
    wrapper.style.transform= "translateY(-200%)";
    title.innerText= "VỊ TRÍ ỨNG TUYỂN";
}
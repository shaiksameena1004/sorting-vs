let arr = [];
let steps = [];
let stepIndex = 0;

let comparisons = 0;
let swaps = 0;

/* INFO */
const info = {
    bubble: {
        name: "Bubble Sort",
        def: "Repeatedly compares adjacent elements and swaps them.",
        working: "Largest element moves to the end in each pass.",
        best: "O(n)",
        avg: "O(n²)",
        worst: "O(n²)",
        space: "O(1)",
        stable: "Yes",
        use: "Used for teaching and small datasets."
    },
    selection: {
        name: "Selection Sort",
        def: "Finds the minimum element and places it at correct position.",
        working: "Select min element and swap with current index.",
        best: "O(n²)",
        avg: "O(n²)",
        worst: "O(n²)",
        space: "O(1)",
        stable: "No",
        use: "Useful when memory writes are costly."
    },
    insertion: {
        name: "Insertion Sort",
        def: "Builds sorted array one element at a time.",
        working: "Takes element and inserts into correct position.",
        best: "O(n)",
        avg: "O(n²)",
        worst: "O(n²)",
        space: "O(1)",
        stable: "Yes",
        use: "Efficient for small or nearly sorted data."
    }
};

function updateInfo() {
    let a = document.getElementById("algo").value;
    let d = info[a];

    document.getElementById("algoName").innerText = d.name;
    document.getElementById("definition").innerText = d.def;
    document.getElementById("working").innerText = d.working;

    document.getElementById("best").innerText = d.best;
    document.getElementById("avg").innerText = d.avg;
    document.getElementById("worst").innerText = d.worst;
    document.getElementById("space").innerText = d.space;

    document.getElementById("stable").innerText = d.stable;
    document.getElementById("use").innerText = d.use;
}

/* DRAW */
function drawBars(a, i=-1, j=-1, sorted=[]) {
    let container = document.getElementById("array");
    container.innerHTML = "";

    let max = Math.max(...a);
    let width = Math.floor(600 / a.length);

    a.forEach((v, idx) => {
        let bar = document.createElement("div");
        bar.className = "bar";

        bar.style.height = (v/max)*300 + "px";
        bar.style.width = width + "px";
        bar.innerText = v;

        if (sorted.includes(idx)) bar.style.background = "green";
        else if (idx === i || idx === j) bar.style.background = "red";

        container.appendChild(bar);
    });

    document.getElementById("comp").innerText = comparisons;
    document.getElementById("swap").innerText = swaps;
}

/* ARRAY */
function generateArray() {
    arr = [];
    for (let i = 0; i < 20; i++)
        arr.push(Math.floor(Math.random() * 100) + 10);
    drawBars(arr);
}

function useInput() {
    let input = document.getElementById("userInput").value.trim();

    if (!input) {
        alert("Enter values like 5,3,8,1");
        return;
    }

    arr = input.split(",").map(x => Number(x.trim()));

    if (arr.some(isNaN)) {
        alert("Invalid input!");
        return;
    }

    drawBars(arr);
}

/* SAVE */
function save(a, i=-1, j=-1, sorted=[]) {
    steps.push({arr:[...a], i, j, sorted:[...sorted]});
}

/* BUBBLE */
function bubble() {
    let a = [...arr];
    steps=[]; comparisons=0; swaps=0;

    for (let i=0;i<a.length;i++){
        for (let j=0;j<a.length-i-1;j++){
            comparisons++;
            save(a,j,j+1);

            if(a[j]>a[j+1]){
                [a[j],a[j+1]]=[a[j+1],a[j]];
                swaps++;
                save(a,j,j+1);
            }
        }
    }
}

/* SELECTION */
function selection() {
    let a=[...arr];
    steps=[]; comparisons=0; swaps=0;

    for(let i=0;i<a.length;i++){
        let min=i;

        for(let j=i+1;j<a.length;j++){
            comparisons++;
            save(a,min,j);
            if(a[j]<a[min]) min=j;
        }

        [a[i],a[min]]=[a[min],a[i]];
        swaps++;
        save(a,i,min);
    }
}

/* INSERTION */
function insertion() {
    let a=[...arr];
    steps=[]; comparisons=0; swaps=0;

    for(let i=1;i<a.length;i++){
        let key=a[i], j=i-1;

        while(j>=0 && a[j]>key){
            comparisons++;
            a[j+1]=a[j];
            swaps++;
            save(a,j,j+1);
            j--;
        }
        a[j+1]=key;
        save(a,j+1);
    }
}

/* START */
async function startSort(){
    stepIndex=0;
    let algo=document.getElementById("algo").value;

    if(algo==="bubble") bubble();
    else if(algo==="selection") selection();
    else if(algo==="insertion") insertion();

    for(let s of steps){
        drawBars(s.arr,s.i,s.j,s.sorted);

        let delay = document.getElementById("speed").value;
        await new Promise(r => setTimeout(r, delay));
    }

    drawBars(steps[steps.length-1].arr, -1, -1,
        Array.from({length:arr.length},(_,i)=>i));
}

/* STEP CONTROL */
function nextStep(){
    if(stepIndex<steps.length){
        let s=steps[stepIndex++];
        drawBars(s.arr,s.i,s.j,s.sorted);
    }
}

function prevStep(){
    if(stepIndex>0){
        let s=steps[--stepIndex];
        drawBars(s.arr,s.i,s.j,s.sorted);
    }
}

/* INIT */
generateArray();
updateInfo();
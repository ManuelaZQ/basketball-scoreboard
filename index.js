let counts = {
    home: 0,
    guest: 0
};

function increment(side, points) {
    counts[side] += points;
    document.getElementById(`count-el-${side}`).textContent = counts[side];
}

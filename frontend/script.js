let skillChart = null;
let companyChart = null;

async function uploadResume() {
    const fileInput = document.getElementById("fileInput");
    const file = fileInput.files[0];

    if (!file) {
        alert("Please upload a PDF file to analyze.");
        return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
        const res = await fetch("http://127.0.0.1:5000/analyze", {
            method: "POST",
            body: formData
        });

        if (!res.ok) {
            throw new Error("Analysis request failed.");
        }

        const data = await res.json();
        updateResults(data);
    } catch (error) {
        console.error(error);
        alert("Unable to analyze resume. Please check the backend and try again.");
    }
}

function updateResults(data) {
    document.getElementById("score").innerText = data.score !== undefined ? `${data.score}` : "--";
    document.getElementById("feedback").innerText = data.feedback || "No feedback available.";

    if (skillChart) {
        skillChart.destroy();
    }
    if (companyChart) {
        companyChart.destroy();
    }

    const skillContext = document.getElementById("skillChart");
    skillChart = new Chart(skillContext, {
        type: 'bar',
        data: {
            labels: data.skills || [],
            datasets: [{
                label: 'Skill Confidence',
                data: (data.skills || []).map(() => 10),
                backgroundColor: '#72d3ff',
                borderRadius: 12,
                barThickness: 22
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false },
                tooltip: { enabled: true }
            },
            scales: {
                x: {
                    ticks: { color: '#cbd2ff' },
                    grid: { display: false }
                },
                y: {
                    beginAtZero: true,
                    max: 10,
                    ticks: { color: '#cbd2ff' },
                    grid: { color: 'rgba(255,255,255,0.08)' }
                }
            }
        }
    });

    const companyContext = document.getElementById("companyChart");
    companyChart = new Chart(companyContext, {
        type: 'pie',
        data: {
            labels: Object.keys(data.companies || {}),
            datasets: [{
                data: Object.values(data.companies || {}),
                backgroundColor: ['#5ee7df', '#6a8dff', '#8f6bff', '#ff8eba', '#53c3ff']
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: '#cbd2ff' }
                },
                tooltip: { enabled: true }
            }
        }
    });
}

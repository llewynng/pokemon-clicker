// =====================
// STATE
// =====================

let pokemon = 0;

let trainer = 0;
let professor = 0;
let town = 0;
let region = 0;

let clickPower = 1;

let trainerPrice = 50;
let professorPrice = 1000;
let townPrice = 5000000;
let regionPrice = 1000000000;

let trainerUnlocked = false;
let professorUnlocked = false;
let townUnlocked = false;
let regionUnlocked = false;

let trainerMultiplier = 1;
let professorMultiplier = 1;
let townMultiplier = 1;
let regionMultiplier = 1;

let currentTab = null;


// =====================
// REFORMAT
// =====================

const suffixes = [
    "",
    "K",
    "M",
    "B",
    "T",
    "QD",
    "QT",
    "SX",
    "SP",
    "OCT",
    "NON",
    "DEC"
];

function formatNumber(num) {

    if (num < 1000)
        return Math.floor(num);

    const tier =
        Math.floor(
            Math.log10(num) / 3
        );

    // beyond DEC -> scientific notation
    if (tier >= suffixes.length) {

        const exponent =
            Math.floor(
                Math.log10(num)
            );

        const mantissa =
            parseFloat(
                (
                    num /
                    Math.pow(
                        10,
                        exponent
                    )
                ).toFixed(2)
            );

        return `${mantissa}e${exponent}`;
    }

    const scaled =
        num /
        Math.pow(
            1000,
            tier
        );

    return (
        parseFloat(
            scaled.toFixed(2)
        ) +
        suffixes[tier]
    );
}


// =====================
// CLICK
// =====================

function pokemonClick() {
    pokemon += clickPower;
    checkUnlocks();
    checkUpgradeUnlocks();   // FIX
    renderUpgrades();
    updateUI();
}


// =====================
// BUY
// =====================

function buyTrainer() {
    if (pokemon < trainerPrice) return;
    pokemon -= trainerPrice;
    trainer++;
    afterBuy();
}

function buyProfessor() {
    if (pokemon < professorPrice) return;
    pokemon -= professorPrice;
    professor++;
    afterBuy();
}

function buyTown() {
    if (pokemon < townPrice) return;
    pokemon -= townPrice;
    town++;
    afterBuy();
}

function buyRegion() {
    if (pokemon < regionPrice) return;
    pokemon -= regionPrice;
    region++;
    afterBuy();
}

function afterBuy() {
    checkUnlocks();
    checkUpgradeUnlocks();   // FIX
    updateUI();
    renderUpgrades();
}


// =====================
// UNLOCKS (FIXED SAFE)
// =====================

function checkUnlocks() {

    if (pokemon >= 25) trainerUnlocked = true;
    if (trainer >= 25) professorUnlocked = true;
    if (professor >= 25) townUnlocked = true;
    if (town >= 25) regionUnlocked = true;

    if (trainerUnlocked) document.getElementById("trainerRow").classList.remove("hidden");
    if (professorUnlocked) document.getElementById("professorRow").classList.remove("hidden");
    if (townUnlocked) document.getElementById("townRow").classList.remove("hidden");
    if (regionUnlocked) document.getElementById("regionRow").classList.remove("hidden");
}


// =====================
// UPGRADES (FIXED)
// =====================

const upgrades = [

    // =====================
    // CLICK
    // =====================

    {
        id:"premierBall",
        name:"Premier Ball",
        category:"click",
        unlock:()=>pokemon>=15,
        cost:30,
        unlocked:false,
        purchased:false,
        description:"+1 click",
        effect:()=>clickPower+=1
    },

    {
        id:"greatBall",
        name:"Great Ball",
        category:"click",
        unlock:()=>pokemon>=50,
        cost:100,
        unlocked:false,
        purchased:false,
        description:"+3 click",
        effect:()=>clickPower+=3
    },

    {
        id:"quickBall",
        name:"Quick Ball",
        category:"click",
        unlock:()=>pokemon>=75,
        cost:150,
        unlocked:false,
        purchased:false,
        description:"+5 click",
        effect:()=>clickPower+=5
    },

    {
        id:"timerBall",
        name:"Timer Ball",
        category:"click",
        unlock:()=>pokemon>=125,
        cost:250,
        unlocked:false,
        purchased:false,
        description:"+10 click",
        effect:()=>clickPower+=10
    },

    {
        id:"duskBall",
        name:"Dusk Ball",
        category:"click",
        unlock:()=>pokemon>=250,
        cost:500,
        unlocked:false,
        purchased:false,
        description:"+30 click",
        effect:()=>clickPower+=30
    },

    {
        id:"ultraBall",
        name:"Ultra Ball",
        category:"click",
        unlock:()=>pokemon>=450,
        cost:1000,
        unlocked:false,
        purchased:false,
        description:"+50 click",
        effect:()=>clickPower+=50
    },

    {
        id:"beastBall",
        name:"Beast Ball",
        category:"click",
        unlock:()=>pokemon>=700,
        cost:1500,
        unlocked:false,
        purchased:false,
        description:"+100 click",
        effect:()=>clickPower+=100
    },

    {
        id:"masterBall",
        name:"Master Ball",
        category:"click",
        unlock:()=>pokemon>=2000,
        cost:5000,
        unlocked:false,
        purchased:false,
        description:"+250 click",
        effect:()=>clickPower+=250
    },

    {
        id:"gsBall",
        name:"GS Ball",
        category:"click",
        unlock:()=>pokemon>=10000,
        cost:25000,
        unlocked:false,
        purchased:false,
        description:"+1000 click",
        effect:()=>clickPower+=1000
    },

    {
        id:"originBall",
        name:"Origin Ball",
        category:"click",
        unlock:()=>pokemon>=100000,
        cost:500000,
        unlocked:false,
        purchased:false,
        description:"+10000 click",
        effect:()=>clickPower+=10000
    },

    // =====================
    // TRAINER
    // =====================

    {
        id:"expShare",
        name:"Exp. Share",
        category:"trainer",
        unlock:()=>trainer>=10,
        cost:500,
        unlocked:false,
        purchased:false,
        description:"Trainer x2",
        effect:()=>trainerMultiplier*=2
    },

    {
        id:"shinyCharm",
        name:"Shiny Charm",
        category:"trainer",
        unlock:()=>trainer>=25,
        cost:2000,
        unlocked:false,
        purchased:false,
        description:"Trainer x2",
        effect:()=>trainerMultiplier*=2
    },

    {
        id:"pokeRadar",
        name:"Poké Radar",
        category:"trainer",
        unlock:()=>trainer>=50,
        cost:10000,
        unlocked:false,
        purchased:false,
        description:"Trainer x3",
        effect:()=>trainerMultiplier*=3
    },

    {
        id:"trainingCamp",
        name:"Training Camp",
        category:"trainer",
        unlock:()=>trainer>=100,
        cost:50000,
        unlocked:false,
        purchased:false,
        description:"Trainer x5",
        effect:()=>trainerMultiplier*=5
    },

    {
        id:"eliteTrainer",
        name:"Elite Trainer Program",
        category:"trainer",
        unlock:()=>trainer>=250,
        cost:250000,
        unlocked:false,
        purchased:false,
        description:"Trainer x10",
        effect:()=>trainerMultiplier*=10
    },

    // =====================
    // PROFESSOR
    // =====================

    {
        id:"pokeCenter",
        name:"PokéCenter",
        category:"professor",
        unlock:()=>professor>=10,
        cost:100000,
        unlocked:false,
        purchased:false,
        description:"Professor x2",
        effect:()=>professorMultiplier*=2
    },

    {
        id:"pokeMart",
        name:"PokéMart",
        category:"professor",
        unlock:()=>professor>=25,
        cost:500000,
        unlocked:false,
        purchased:false,
        description:"Professor x2",
        effect:()=>professorMultiplier*=2
    },

    {
        id:"trainingArea",
        name:"Training Area",
        category:"professor",
        unlock:()=>professor>=50,
        cost:2000000,
        unlocked:false,
        purchased:false,
        description:"Professor x3",
        effect:()=>professorMultiplier*=3
    },

    {
        id:"safariZone",
        name:"Safari Zone",
        category:"professor",
        unlock:()=>professor>=100,
        cost:10000000,
        unlocked:false,
        purchased:false,
        description:"Professor x5",
        effect:()=>professorMultiplier*=5
    },

    {
        id:"pokeGym",
        name:"PokéGym",
        category:"professor",
        unlock:()=>professor>=250,
        cost:50000000,
        unlocked:false,
        purchased:false,
        description:"Professor x10",
        effect:()=>professorMultiplier*=10
    },

    // =====================
    // TOWN
    // =====================

    {
        id:"eliteFour",
        name:"Elite Four",
        category:"town",
        unlock:()=>town>=10,
        cost:100000000,
        unlocked:false,
        purchased:false,
        description:"Town x2",
        effect:()=>townMultiplier*=2
    },

    {
        id:"champion",
        name:"Champion",
        category:"town",
        unlock:()=>town>=25,
        cost:500000000,
        unlocked:false,
        purchased:false,
        description:"Town x2",
        effect:()=>townMultiplier*=2
    },

    {
        id:"pokemonLeague",
        name:"Pokémon League",
        category:"town",
        unlock:()=>town>=50,
        cost:2000000000,
        unlocked:false,
        purchased:false,
        description:"Town x3",
        effect:()=>townMultiplier*=3
    },

    {
        id:"battleFrontier",
        name:"Battle Frontier",
        category:"town",
        unlock:()=>town>=100,
        cost:10000000000,
        unlocked:false,
        purchased:false,
        description:"Town x5",
        effect:()=>townMultiplier*=5
    },

    {
        id:"hallOfFame",
        name:"Hall of Fame",
        category:"town",
        unlock:()=>town>=250,
        cost:50000000000,
        unlocked:false,
        purchased:false,
        description:"Town x10",
        effect:()=>townMultiplier*=10
    },

    // =====================
    // REGION
    // =====================

    {
        id:"regionalLeague",
        name:"Regional League",
        category:"region",
        unlock:()=>region>=10,
        cost:100000000000,
        unlocked:false,
        purchased:false,
        description:"Region x2",
        effect:()=>regionMultiplier*=2
    },

    {
        id:"championCup",
        name:"Champion Cup",
        category:"region",
        unlock:()=>region>=25,
        cost:500000000000,
        unlocked:false,
        purchased:false,
        description:"Region x2",
        effect:()=>regionMultiplier*=2
    },

    {
        id:"worldTournament",
        name:"World Tournament",
        category:"region",
        unlock:()=>region>=50,
        cost:2000000000000,
        unlocked:false,
        purchased:false,
        description:"Region x3",
        effect:()=>regionMultiplier*=3
    },

    {
        id:"worldChampionship",
        name:"World Championship",
        category:"region",
        unlock:()=>region>=100,
        cost:10000000000000,
        unlocked:false,
        purchased:false,
        description:"Region x5",
        effect:()=>regionMultiplier*=5
    },

    {
        id:"pokemonMaster",
        name:"Pokémon Master",
        category:"region",
        unlock:()=>region>=250,
        cost:50000000000000,
        unlocked:false,
        purchased:false,
        description:"Region x10",
        effect:()=>regionMultiplier*=10
    },

    // =====================
    // SPECIAL
    // =====================

    {
        id:"luckyEgg",
        name:"Lucky Egg",
        category:"special",
        unlock:()=>pokemon>=1000000,
        cost:10000000,
        unlocked:false,
        purchased:false,
        description:"+10000 click",
        effect:()=>clickPower+=10000
    },

    {
        id:"rareCandy",
        name:"Rare Candy",
        category:"special",
        unlock:()=>trainer>=500,
        cost:100000000,
        unlocked:false,
        purchased:false,
        description:"Trainer x2",
        effect:()=>trainerMultiplier*=2
    },

    {
        id:"expCandyXL",
        name:"EXP Candy XL",
        category:"special",
        unlock:()=>professor>=500,
        cost:1000000000,
        unlocked:false,
        purchased:false,
        description:"Professor x2",
        effect:()=>professorMultiplier*=2
    },

    {
        id:"masterResearch",
        name:"Master Research",
        category:"special",
        unlock:()=>town>=500,
        cost:10000000000,
        unlocked:false,
        purchased:false,
        description:"Town x2",
        effect:()=>townMultiplier*=2
    },

    {
        id:"arceusBlessing",
        name:"Arceus's Blessing",
        category:"special",
        unlock:()=>region>=500,
        cost:100000000000,
        unlocked:false,
        purchased:false,
        description:"Region x2",
        effect:()=>regionMultiplier*=2
    }

];


// =====================
// UPGRADE UNLOCKS
// =====================

function checkUpgradeUnlocks() {

    upgrades.forEach(upgrade => {

        if (!upgrade.unlocked && upgrade.unlock()) {
            upgrade.unlocked = true;
        }

    });

}


// =====================
// UI
// =====================

function updateUI() {

    document.getElementById("pokemonText").innerText =
        "Pokémon: " + formatNumber(pokemon);

    document.getElementById("trainerText").innerText =
        "Trainer: " + formatNumber(trainer);

    document.getElementById("professorText").innerText =
        "Professor: " + formatNumber(professor);

    document.getElementById("townText").innerText =
        "Town: " + formatNumber(town);

    document.getElementById("regionText").innerText =
        "Region: " + formatNumber(region);

    document.getElementById("trainerCostText").innerText =
        "Cost: " + formatNumber(trainerPrice);

    document.getElementById("professorCostText").innerText =
        "Cost: " + formatNumber(professorPrice);

    document.getElementById("townCostText").innerText =
        "Cost: " + formatNumber(townPrice);

    document.getElementById("regionCostText").innerText =
        "Cost: " + formatNumber(regionPrice);
}


// =====================
// RENDER UPGRADES (FIXED)
// =====================

function renderUpgrades() {

    const container = document.getElementById("upgradeContainer");
    container.innerHTML = "";

    const categories = [
        "click",
        "trainer",
        "professor",
        "town",
        "region",
        "special"
    ];

    categories.forEach(cat => {

        const list = upgrades
            .filter(u => u.category === cat)
            .filter(u => u.unlocked)
            .filter(u => !u.purchased);

        if (list.length === 0) return;

        const header = document.createElement("h3");
        header.innerText = cat.toUpperCase();
        container.appendChild(header);

        list.forEach(u => {

            const div = document.createElement("div");
            div.className = "upgrade";

            const canBuy = pokemon >= u.cost;

            div.innerHTML = `
                <div class="upgrade-row">
                    <div>
                        <p><b>${u.name}</b></p>
                        <p>${u.description}</p>
                    </div>
                    <div style="text-align:right">
                        <p>Cost: ${formatNumber(u.cost)}</p>
                        <button id="${u.id}" ${canBuy ? "" : "disabled"}>Buy</button>
                    </div>
                </div>
            `;

            container.appendChild(div);

            document.getElementById(u.id).onclick = () => {
                if (pokemon < u.cost) return;
                pokemon -= u.cost;
                u.purchased = true;
                u.effect();
                renderUpgrades();
                updateUI();
            };
        });
    });
}

// =====================
// ?????????????????????
// =====================

const tabButtons =
    document.querySelectorAll(".tab-button");

tabButtons.forEach(button => {

    button.addEventListener("click", () => {

        const tabName =
            button.innerText;

        // clicked same tab
        if (currentTab === tabName) {

            currentTab = null;

            button.classList.remove("active");

            document
                .querySelector(".container")
                .classList.remove("hidden");

            document
                .getElementById("tabScreen")
                .classList.add("hidden");

            return;
        }

        // deselect all
        tabButtons.forEach(b =>
            b.classList.remove("active")
        );

        // select current
        currentTab = tabName;

        button.classList.add("active");

        // hide game
        document
            .querySelector(".container")
            .classList.add("hidden");

        // show tab
        const screen =
            document.getElementById("tabScreen");

        screen.classList.remove("hidden");

        if (
            tabName ===
            "Upgrades 🛒"
        ) {

            renderUpgradePage();

            }

        else {

            document
                .getElementById(
                    "tabContent"
                ).innerHTML = `

                    <h1>
                        ${tabName}
                        </h1>

                    <p>
                        Content coming soon...
                    </p>

                `;
            }
    });

});

function renderUpgradePage() {

    const total =
        upgrades.length;

    const bought =
        upgrades.filter(
            u => u.purchased
        ).length;

    const unlocked =
        upgrades.filter(
            u => u.unlocked
        ).length;

    const completion =
        parseFloat(
            (
                bought /
                total *
                100
            ).toFixed(2)
        );

    const categories = [
        "click",
        "trainer",
        "professor",
        "town",
        "region",
        "special"
    ];

    let html = `

        <h1>
            Upgrades 🛒
        </h1>

        <p>
            Bought Upgrades:
            ${bought}/${total}
        </p>

        <p>
            Unlocked Upgrades:
            ${unlocked}/${total}
        </p>

        <p>
            Completion:
            ${completion}%
        </p>

        <br>

    `;

    categories.forEach(cat => {

        const categoryUpgrades =
            upgrades.filter(
                u => u.category === cat
            );

        const categoryBought =
            categoryUpgrades.filter(
                u => u.purchased
            ).length;

        html += `
            <h2>
                ${cat.toUpperCase()}
                (${categoryBought}/${categoryUpgrades.length})
            </h2>
        `;

        categoryUpgrades.forEach(u => {

            let symbol = "🔒";

            if (u.purchased)
                symbol = "✓";

            else if (u.unlocked)
                symbol = "✗";

            html += `
                <p>
                    ${symbol}
                    ${u.name}
                </p>
            `;
        });

        html += "<br>";
    });

    document
        .getElementById(
            "tabContent"
        ).innerHTML = html;
}

// =====================
// LOOP
// =====================

// =====================
// LOOP
// =====================

// =====================
// LOOP
// =====================

setInterval(() => {

    // production
    pokemon += trainer * trainerMultiplier;

    // professors generate trainers
    trainer += professor * professorMultiplier

    // towns generate professors
    professor += town * townMultiplier

    // regions generate towns
    town += region * regionMultiplier
    
    checkUnlocks();
    checkUpgradeUnlocks();

    updateUI();
    renderUpgrades();

}, 100);


// =====================
// INIT
// =====================

checkUnlocks();
checkUpgradeUnlocks();

updateUI();
renderUpgrades();

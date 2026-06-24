// Double-scrubbed and verified list ensuring NO leakage of target values in definitions.
const curatedMasterList = [
    // --- FINANCE & ECONOMICS ---
    { w: "ASSET", h: "A resource with economic value owned by an individual or corporation." },
    { w: "CREDIT", h: "The trust which allows one party to provide funds or resources to another." },
    { w: "PROFIT", h: "The financial gain remaining after subtracting production and operating costs." },
    { w: "YIELD", h: "The percentage income return generated on an investment over a specific period." },
    { w: "EQUITY", h: "The value of units issued by a firm or structural corporate ownership properties." },
    { w: "LIQUID", h: "A resource that can be rapidly converted into cash with minimal value impact." },
    { w: "AUDIT", h: "An official inspection and independent verification of an organization's accounts." },
    { w: "LEDGER", h: "A company's main book for recording economic transactions and balances." },
    { w: "MARGIN", h: "The structural difference between a product's baseline cost and its sale price." },
    { w: "CAPITAL", h: "Wealth in the form of money or holdings owned by an organization or person." },
    { w: "BUDGET", h: "An estimation of revenue and expenses over a specified future timeline." },
    { w: "MARKET", h: "A public arena or structural mechanism for buying and selling commercial holdings." },
    { w: "TAXES", h: "Compulsory charges imposed by governments on corporate business or personal income." },
    { w: "DEBT", h: "An explicit obligation or amount of money owed by one party to a lender." },
    { w: "TREND", h: "The general directional movement of macro metrics or pricing valuations." },
    { w: "FISCAL", h: "Relating to government revenues, systemic spending, and taxation policy." },
    { w: "TARIFF", h: "A tax or duty imposed by a government on imports or exports of goods." },
    { w: "SUPPLY", h: "The total amount of a specific good or service available to consumers." },
    { w: "DEMAND", h: "A consumer's desire and willingness to pay a price for a specific commodity." },
    { w: "POLICY", h: "A course or principle of action adopted by a government or central bank." },
    { w: "FINANCE", h: "The professional management of large amounts of wealth by institutions or individuals." },
    { w: "REVENUE", h: "The total amount of money received by a company for goods sold or services provided." },
    { w: "INCOME", h: "Money received, especially on a regular basis, for work or through investments." },
    { w: "BANKING", h: "The business activity of accepting, safeguarding, and lending transactional cash." },
    { w: "FUNDING", h: "Money provided, especially by an organization or government, for a specific purpose." },
    { w: "SAVINGS", h: "The portion of disposable income that is not spent on current consumption." },
    { w: "INVOICE", h: "A commercial document issued by a seller to a buyer relating to a sale transaction." },
    { w: "PAYMENT", h: "The transfer of one form of value in exchange for provision of goods." },
    { w: "BALANCE", h: "The amount of money remaining in a particular banking or accounting ledger." },
    { w: "LOANER", h: "An entity or institution that temporarily parts with liquid wealth on interest guidelines." },
    { w: "GROWTH", h: "The process of increasing in physical size, value, or structural quantity." },
    { w: "WEALTH", h: "An abundance of valuable possessions, money, or resources." },
    { w: "EXPORT", h: "Send goods or services to another country for sale or commercial exchange." },
    { w: "IMPORT", h: "Bring goods or services into a country from abroad for local consumption." },
    { w: "LABOR", h: "Work, especially hard physical effort, or the human workforce used in production." },
    { w: "OUTPUT", h: "The total amount of something produced by a person, machine, or industry." },
    { w: "SECTOR", h: "An area of the economy in which businesses share the same or a related product line." },
    { w: "FACTOR", h: "A circumstance, fact, or influence that contributes to an economic result." },
    { w: "REFORM", h: "Make changes in something, typically a social or financial institution, to improve it." },
    { w: "CRISIS", h: "A time of intense macroeconomic difficulty, trouble, or structural danger." },
    { w: "INTEREST", h: "The monetary charge for borrowing wealth, typically expressed as an annual percentage." },
    { w: "CURRENCY", h: "A system of money in common use, especially for people in a sovereign nation." },
    { w: "SOLVENCY", h: "The possession of resources excess of liabilities; ability to pay long-term obligations." },
    { w: "ANNUITY", h: "A fixed sum of cash paid to someone each year, typically for the rest of their life." },
    { w: "DEFLATE", h: "A reduction of the general level of prices in an economy over a timeline." },
    { w: "COMMERCE", h: "The activity of buying and selling, especially on a large scale across industries." },
    { w: "BARTER", h: "Exchange goods or services for other provisions without using standard money." },
    { w: "SCARCITY", h: "The state of being in short supply; a shortage of fundamental economic resources." },
    { w: "MONOPOLY", h: "The exclusive possession or control of the supply of or trade in a commodity." },
    { w: "EXPENSE", h: "The cost required for an operation; the money spent on an item." },
    { w: "DEPOSIT", h: "A sum of money placed or kept in a bank account, usually to gain returns." },
    { w: "DEFAULT", h: "Failure to fulfill an obligation, especially to repay an outstanding commitment." },
    { w: "COLLATERAL", h: "Something pledged as security for repayment, to be forfeited in a failure state." },
    { w: "LIABILITY", h: "The state of being responsible for something, especially a legal debt obligation." },
    { w: "RECOVERY", h: "A return to a normal or healthy economic state after a period of heavy decline." },
    { w: "STABILITY", h: "The state of being secure, steady, or resistant to sudden macro shocks." },
    { w: "STAGNATE", h: "Cease to develop or progress; become sluggish or inactive in structural expansion." },
    { w: "SUBSIDY", h: "A sum of money granted by the state to assist an industry or business sector." },
    { w: "INFLATE", h: "A general increase in prices and fall in the purchasing value of country currency." },
    { w: "MINTING", h: "The primary process of manufacturing coins or tracking sovereign distributions." },

    // --- STOCKS & INVESTMENTS ---
    { w: "BOND", h: "A fixed income security representing an investor loan made to a corporate or state borrower." },
    { w: "STOCK", h: "A core financial instrument representing fractional corporate ownership equity." },
    { w: "SHARES", h: "Equal units of capital investment distributed by an enterprise to public trading arenas." },
    { w: "BETA", h: "A systematic metric measuring structural volatility variance against broad indexes." },
    { w: "INDEX", h: "A mathematical proxy benchmark tracking the performance of selective public companies." },
    { w: "TRADE", h: "The immediate bilateral exchange tracking commercial asset transaction parameters." },
    { w: "FOREX", h: "The decentralized international network framework facilitating cross-currency operations." },
    { w: "BROKER", h: "The authorized executing intermediary facilitating transactional exchange mechanics." },
    { w: "OPTION", h: "A financial derivative offering non-obligatory execution purchase or sale choices." },
    { w: "TICKER", h: "A system of alphanumeric characters representing specific publicly traded enterprises." },
    { w: "DIVIDEND", h: "A sum of money paid regularly by a company to its equity holders out of its profits." },
    { w: "PORTFOLIO", h: "A range of investments held by an individual or organization." },
    { w: "EQUITIES", h: "Financial securities representing residual corporate ownership clauses." },
    { w: "VOLATILITY", h: "Liability to change rapidly and unpredictably, creating trading risks." },
    { w: "ARBITRAGE", h: "The simultaneous buying and selling of items in different setups to profit from price gaps." },
    { w: "LIQUIDITY", h: "The availability of easily exchangeable assets or rapid execution capability." },
    { w: "BULLISH", h: "Characterized by optimism and expectation that market prices will rise." },
    { w: "BEARISH", h: "Characterized by pessimism and expectation that market prices will fall." },
    { w: "FUTURE", h: "A contract obligating the buyer to purchase an underlying item at a fixed later date." },
    { w: "SPREAD", h: "The difference between the bid price and the ask price of a tracked security." },
    { w: "VOLUME", h: "The total number of units or contracts executed during a given session timeline." },
    { w: "RALLY", h: "A period of sustained increases in the pricing of equity, debt notes, or indexes." },
    { w: "CRASH", h: "A sudden dramatic decline of prices across a significant cross-section of an exchange." },
    { w: "REBOUND", h: "An increase in value or trading metrics after a recent period of heavy decline." },
    { w: "MARGINS", h: "Borrowed funds used to buy securities, or collateral deposited for a speculative account." },
    { w: "VALUATION", h: "An estimation of something's worth, especially the calculated fundamental value of a company." },
    { w: "EARNINGS", h: "A company's net profits recorded in a given quarter or fiscal tracking cycle." },
    { w: "INSIDER", h: "Illegal practices on an exchange to one's advantage through access to confidential corporate data." },
    { w: "HEDGING", h: "Protecting oneself against financial loss or price fluctuations by compensatory transactions." },
    { w: "DERIVATIVE", h: "An arrangement whose value is dependent upon or derived from an underlying primary asset." },
    { w: "MUTUAL", h: "An investment program funded by stakeholders that trades in highly diversified holdings." },
    { w: "WARRANTS", h: "Securities that give the right to purchase equity at a specific price within a certain timeframe." },
    { w: "EXCHANGE", h: "A marketplace in which corporate units, choices, and debt notes are bought and sold." },
    { w: "LIQUIDATE", h: "Convert holdings into immediate cash, typically by selling them on the open platform." },
    { w: "PREMIUM", h: "An amount to be paid for a contract or the sum above nominal book value of a unit." },
    { w: "DISCOUNT", h: "A reduction in the usual price or a unit selling below its explicit book metrics." },
    { w: "MATURITY", h: "The period of time at the end of which a financial note or contract is due for settlement." },
    { w: "PRINCIPAL", h: "A sum of money lent or invested, on which interest yields are calculated." },
    { w: "HOLDINGS", h: "Property, units, and other financial assets kept in an investor's ledger profile." },
    { w: "CLOSING", h: "The final trading price of a security recorded at the end of a market session." },
    { w: "OPENING", h: "The initial starting price of a security when an exchange begins trading for the day." },
    { w: "SHORTING", h: "Selling a borrowed security with the expectation that its pricing will soon drop." },
    { w: "LONGTERM", h: "An investment strategy focused on keeping assets for an extended period, often years." },
    { w: "ANALYST", h: "A financial professional who evaluates securities and corporate performance profiles." },
    { w: "MERGER", h: "The structural combination of two separate corporate entities into one unified legal enterprise." },
    { w: "FLOTATION", h: "The launching of a commercial company by enlisting it on a public open market." },
    { w: "OFFERING", h: "The issue or sale of a security or financial asset bundle to public buyers." },
    { w: "TURNOVER", h: "The aggregate volume or aggregate financial value of trades processed inside a session." },
    { w: "RETRAGE", h: "The process of looking at standard corporate charts to review historical pricing updates." },
    { w: "AVERAGE", h: "The statistical mid-point calculation of varied acquisition entry points." },
    { w: "REWARD", h: "The absolute profit scale achieved following a high-risk corporate venture." },
    { w: "VALUE", h: "Securities currently trading below their estimated fundamental intrinsic metrics." },
    { w: "SAFETY", h: "Defensive investment approach seeking capital preservation above high speculative returns." },
    { w: "RECORD", h: "The specific calendar deadline tracking established distribution allocations." },
    { w: "PAYOUT", h: "The final actual cash or stock unit transmission processed for equity investors." },
    { w: "ALPHA", h: "A metric measuring active performance excess returns relative to a baseline benchmark." },

    // --- GAMES & GENERAL VOCABULARY ---
    { w: "THEATER", h: "A building designed specifically for watching live dramatic plays or films." },
    { w: "WIZARD", h: "A person who is outstandingly clever or skillful at a particular activity." },
    { w: "ZENITH", h: "The time at which something is most powerful, successful, or at its absolute peak." },
    { w: "VORTEX", h: "A mass of whirling fluid or air, or a whirlpool of highly engaging activity." },
    { w: "ORACLE", h: "A person or system thought to provide wise counsel or prophetic predictions." },
    { w: "JOURNEY", h: "An act of traveling from one place to another over a long extended period." },
    { w: "MYSTERY", h: "Something that is difficult or impossible to immediately understand or explain." },
    { w: "PHANTOM", h: "A ghost, apparition, or something existing in perception only." },
    { w: "VINTAGE", h: "Denoting something from the past of high quality and enduring classic design values." },
    { w: "CAPTURE", h: "Take into one's possession, or snap a photographic image frame via lenses." },
    { w: "RESTORE", h: "Bring back a past classic artifact into its original unblemished visual state." },
    { w: "STUDENT", h: "A person who is formally engaged in learning and studying a technical field." },
    { w: "PROJECT", h: "An individual or collaborative enterprise that is carefully planned to achieve an objective." },
    { w: "ENGLISH", h: "The primary international language standard used worldwide across global commerce." },
    { w: "FORECAST", h: "Predict or estimate a future event or structural direction based on analytical metrics." },
    { w: "INSIGHT", h: "An accurate and deep intuitive understanding of a complex mechanism or theme." },
    { w: "ANALYSIS", h: "Detailed examination of the elements or structure of something as a basis for discussion." },
    { w: "TRACKER", h: "A utility ledger tool compiled to systematically log incremental daily progress milestones." },
    { w: "PRACTICE", h: "The actual application or use of an idea or method, as opposed to pure theories." },
    { w: "PLATFORM", h: "A raised floor, or an online digital infrastructure environment for freelance tracking." },
    { w: "EXPERT", h: "A person who has a comprehensive and authoritative knowledge of a particular domain." },
    { w: "LEGALITY", h: "The quality or state of being in accordance with law or framework rules." },
    { w: "CREATIVE", h: "Relating to or involving the imagination or original ideas to produce unique works." },
    { w: "BRANDING", h: "The marketing practice of creating a name or design that differentiates an identity." },
    { w: "INTERVIEW", h: "A formal meeting at which someone is evaluated regarding entry capabilities." },
    { w: "MILESTONE", h: "An action or event marking a significant change or stage in development." },
    { w: "KNOWLEDGE", h: "Facts, information, and skills acquired by a person through experience." },
    { w: "FORMULA", h: "A mathematical relationship expressed in symbols, or an Excel function statement." },
    { w: "CONSUMER", h: "A person who purchases commodities and provisions for personal use." },
    { w: "REGION", h: "An area, especially part of a country having definable geographic characteristics." },
    { w: "GRAIN", h: "The beautiful old-school micro texture lines visible in classic analog photography." },
    { w: "SOFTFOCUS", h: "A deliberate camera effect creating smooth gentle details rejecting harsh digital sharpness." },
    { w: "UNIVERSITY", h: "An educational institution designed for high-level instruction, exams, or advanced research." },
    { w: "DATASET", h: "A collection of related blocks of information composed of separate elements." },
    { w: "LEVEL", h: "A specific stage or degree of difficulty within a puzzle or challenge sequence." },
    { w: "SCORE", h: "The numerical points logged indicating systemic operational progress tracking." }
];

let dynamicList = [];
let currentPuzzle = null;
let score = 0;
let level = 1;
let timeLeft = 30;
let timerInterval = null;
let isWaiting = false;

function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function jumbleWord(word) {
    let letters = word.split("");
    let jumbled = shuffle([...letters]).join("");
    while(jumbled === word && word.length > 1) {
        jumbled = shuffle([...letters]).join("");
    }
    return jumbled;
}

function startTimer() {
    clearInterval(timerInterval);
    timeLeft = 30;
    const display = document.getElementById("time-display");
    display.innerText = timeLeft;
    
    timerInterval = setInterval(() => {
        if (isWaiting) return;
        timeLeft--;
        display.innerText = timeLeft;
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            triggerGameOver();
        }
    }, 1000);
}

function triggerGameOver() {
    isWaiting = true;
    document.getElementById("game-container").classList.add("hidden");
    document.getElementById("gameover-container").classList.remove("hidden");
    document.getElementById("final-score").innerText = score;
    document.getElementById("gameover-reason").innerText = `⏳ Time ran out! The correct answer was "${currentPuzzle.w}".`;
}

function loadSession() {
    if (dynamicList.length === 0) {
        if (level > 1) {
            triggerPoolCompletionView();
            return;
        } else {
            dynamicList = [...curatedMasterList];
            shuffle(dynamicList);
        }
    }

    currentPuzzle = dynamicList.pop();
    
    document.getElementById("hint-box").innerText = currentPuzzle.h;
    document.getElementById("tracker-display").innerText = `${dynamicList.length} words left this round`;
    
    displayJumbledBlocks();
    document.getElementById("user-input").value = "";
    document.getElementById("status-banner").innerText = "";
    startTimer();
}

function displayJumbledBlocks() {
    const container = document.getElementById("letters-box");
    container.innerHTML = "";
    const shuffledChars = jumbleWord(currentPuzzle.w);
    
    shuffledChars.split("").forEach((char, index) => {
        const block = document.createElement("div");
        block.className = "letter-block";
        block.innerText = char;
        block.style.animationDelay = `${index * 0.1}s`;
        container.appendChild(block);
    });
}

function processGuess() {
    if (isWaiting) return;
    const guess = document.getElementById("user-input").value.trim().toUpperCase();
    const banner = document.getElementById("status-banner");

    if (guess === currentPuzzle.w.toUpperCase()) {
        clearInterval(timerInterval);
        isWaiting = true;
        score += 10;
        level += 1;
        document.getElementById("score-display").innerText = score;
        document.getElementById("level-display").innerText = level;
        
        banner.className = "status-message status-success";
        banner.innerText = "✨ Correct! Loading next level...";
        
        setTimeout(() => {
            isWaiting = false;
            loadSession();
        }, 1000);
    } else {
        banner.className = "status-message status-fail";
        banner.innerText = "❌ Incorrect answer, look closely at the letters!";
    }
}

function triggerPoolCompletionView() {
    clearInterval(timerInterval);
    document.getElementById("game-container").classList.add("hidden");
    document.getElementById("completion-container").classList.remove("hidden");
}

function resetWholeGame() {
    score = 0;
    level = 1;
    dynamicList = [...curatedMasterList];
    shuffle(dynamicList);
    
    document.getElementById("score-display").innerText = score;
    document.getElementById("level-display").innerText = level;
    
    document.getElementById("gameover-container").classList.add("hidden");
    document.getElementById("completion-container").classList.add("hidden");
    document.getElementById("game-container").classList.remove("hidden");
    
    isWaiting = false;
    loadSession();
}

document.getElementById("submit-btn").addEventListener("click", processGuess);
document.getElementById("user-input").addEventListener("keypress", (e) => {
    if(e.key === "Enter") processGuess();
});

document.getElementById("reshuffle-btn").addEventListener("click", () => {
    if (!isWaiting) displayJumbledBlocks();
});

document.getElementById("skip-btn").addEventListener("click", () => {
    if (!isWaiting) loadSession();
});

document.getElementById("restart-btn").addEventListener("click", resetWholeGame);
document.getElementById("play-again-btn").addEventListener("click", resetWholeGame);

// First initialization
resetWholeGame();
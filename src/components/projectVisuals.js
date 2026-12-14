

const inventory =
  "https://user-images.rightblogger.com/ai/4bb1b7d4-3069-40dc-8c87-717b40f5653a/warehouse-inventory-desk-laptop-barcode-scanner-793ddc46.jpg";


const foodDelivery =
  "https://cdn.dribbble.com/userupload/43878846/file/original-6866cfc2f5b91770638d12b039f26c76.webp?resize=752x&vertical=center";


const ragChart =
  "https://www.inetsoft.com/images/website/retrieval-augmented-generation-dashboard.webp";

const svgImage = (content) =>
  `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg"
         width="800"
         height="500"
         viewBox="0 0 800 500"
         font-family="Arial, sans-serif">
      ${content}
    </svg>
  `)}`;

// ==========================================
// PROJECT 4 - ONLINE CODING PLATFORM
// ==========================================

const codingPlatform = svgImage(`

  <rect width="800" height="500" fill="#101a25"/>

  <!-- MAIN APPLICATION WINDOW -->

  <rect
    x="25" y="25"
    width="750" height="450"
    rx="12"
    fill="#151c26"
    stroke="#344450"
  />

  <!-- APPLICATION HEADER -->

  <rect
    x="25" y="25"
    width="750" height="55"
    rx="10"
    fill="#202c39"
  />

  <circle cx="47" cy="52" r="5" fill="#ef6666"/>
  <circle cx="64" cy="52" r="5" fill="#eac466"/>
  <circle cx="81" cy="52" r="5" fill="#00e9bd"/>

  <text
    x="105" y="59"
    fill="#00e9bd"
    font-size="21"
    font-weight="bold"
  >
    CodePlatform
  </text>

  <text
    x="746" y="58"
    text-anchor="end"
    font-size="14"
    fill="#bac4d0"
  >
    Practice / Problems
  </text>

  <!-- PROBLEM DESCRIPTION -->

  <rect
    x="42" y="96"
    width="278" height="360"
    rx="7"
    fill="#1b2633"
  />

  <text
    x="60" y="128"
    fill="#ffffff"
    font-size="22"
    font-weight="bold"
  >
    01. Two Sum
  </text>

  <rect
    x="60" y="145"
    width="53" height="23"
    rx="5"
    fill="#174b3c"
  />

  <text
    x="86" y="161"
    text-anchor="middle"
    font-size="13"
    fill="#00e9bd"
  >
    Easy
  </text>

  <text x="60" y="197"
        font-size="14" fill="#b5c5d7">
    Find two numbers that add
  </text>

  <text x="60" y="219"
        font-size="14" fill="#b5c5d7">
    up to the given target.
  </text>

  <text x="60" y="257"
        font-size="15" fill="white"
        font-weight="bold">
    Example
  </text>

  <rect
    x="60" y="272"
    width="240" height="86"
    rx="5"
    fill="#111923"
  />

  <text x="71" y="296"
        font-size="13"
        fill="#9eb0c0"
        font-family="monospace">
    Input: [2, 7, 11, 15]
  </text>

  <text x="71" y="317"
        font-size="13"
        fill="#9eb0c0"
        font-family="monospace">
    Target: 9
  </text>

  <text x="71" y="340"
        font-size="13"
        fill="#00e9bd"
        font-family="monospace">
    Output: [0, 1]
  </text>

  <!-- CODE EDITOR -->

  <rect
    x="335" y="96"
    width="423" height="250"
    rx="7"
    fill="#101720"
  />

  <rect
    x="335" y="96"
    width="423" height="36"
    rx="7"
    fill="#273443"
  />

  <text x="351" y="119"
        fill="white" font-size="13">
    Python 3
  </text>

  <text
    x="740" y="119"
    text-anchor="end"
    fill="#7f9eb9"
    font-size="12"
  >
    solution.py
  </text>

  ${[
    ["def two_sum(nums, target):", "#c795ea"],
    ["    seen = {}", "#a8d1f0"],
    ["    for i, n in enumerate(nums):", "#e2bc78"],
    ["        diff = target - n", "#a8d1f0"],
    ["        if diff in seen:", "#c795ea"],
    ["            return [seen[diff], i]", "#82dbbe"],
    ["        seen[n] = i", "#a8d1f0"]
  ].map(([line, color], index) => `

    <text
      x="354"
      y="${160 + index * 25}"
      font-size="13"
      fill="#64798e"
      font-family="monospace"
    >
      ${index + 1}
    </text>

    <text
      x="379"
      y="${160 + index * 25}"
      font-size="14"
      fill="${color}"
      font-family="monospace"
      xml:space="preserve"
    >${line}</text>

  `).join("")}

  <!-- TEST CASE RESULTS -->

  <rect
    x="335" y="358"
    width="423" height="98"
    rx="7"
    fill="#142e29"
  />

  <text
    x="353" y="386"
    font-size="16"
    fill="#00e9bd"
    font-weight="bold"
  >
    ✓ Accepted
  </text>

  <text
    x="353" y="412"
    font-size="13"
    fill="#b6d8cf"
  >
    All test cases passed
  </text>

  <!-- SUBMIT BUTTON -->

  <rect
    x="656" y="377"
    width="87" height="35"
    rx="5"
    fill="#00e9bd"
  />

  <text
    x="699" y="399"
    font-size="13"
    fill="#111111"
    text-anchor="middle"
    font-weight="bold"
  >
    Submit
  </text>

`);


export const projectVisuals = {
  project1: inventory,
  project2: foodDelivery,
  project3: ragChart,
  project4: codingPlatform,
};



const escapeCode = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// SYNTAX HIGHLIGHTING

const highlightCode = (line) => {
  const pattern =
    /("[^"]*"|'[^']*'|#[^\n]*|\b(?:from|import|class|def|return|if|else|for|in|const|export|default|function|async|await|with|True|False|None)\b|\b\d+\b)/g;

  return line.split(pattern).map((part) => {
    let color = "#d6deeb";

    if (/^#/.test(part)) {
      color = "#637777";
    } else if (/^["']/.test(part)) {
      color = "#addb67";
    } else if (/^\d+$/.test(part)) {
      color = "#f78c6c";
    } else if (
      /^(from|import|class|def|return|if|else|for|in|const|export|default|function|async|await|with|True|False|None)$/.test(part)
    ) {
      color = "#c792ea";
    }

    return `<tspan fill="${color}">${escapeCode(part)}</tspan>`;
  }).join("");
};


const createCodeVisual = (
  filename,
  language,
  title,
  code
) => {

  const lines = code.trim().split("\n");

  const height = Math.max(
    750,
    190 + lines.length * 31
  );

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
         width="1200"
         height="${height}"
         viewBox="0 0 1200 ${height}">

      <defs>

        <linearGradient id="editorBackground"
          x1="0%" y1="0%"
          x2="100%" y2="100%">

          <stop offset="0%" stop-color="#111c2b"/>
          <stop offset="100%" stop-color="#080e17"/>

        </linearGradient>

      </defs>

      <!-- BACKGROUND -->

      <rect width="1200"
            height="${height}"
            fill="url(#editorBackground)"/>

      <!-- EDITOR TITLE BAR -->

      <rect width="1200"
            height="65"
            fill="#172333"/>

      <circle cx="30" cy="32" r="8" fill="#ff605c"/>
      <circle cx="57" cy="32" r="8" fill="#ffbd44"/>
      <circle cx="84" cy="32" r="8" fill="#00ca4e"/>

      <text x="600" y="39"
            fill="#aab7ca"
            font-size="21"
            font-family="Arial"
            text-anchor="middle">
        ${escapeCode(filename)}
      </text>

      <!-- PROJECT TITLE -->

      <text x="35" y="106"
            fill="#00e9bd"
            font-size="25"
            font-weight="bold"
            font-family="Arial">
        ${escapeCode(title)}
      </text>

      <path d="M30 128 H1170"
            stroke="#27374a"/>

      <!-- LINE NUMBER SEPARATOR -->

      <path d="M78 145 V${height - 55}"
            stroke="#27374a"/>

      <!-- CODE LINES -->

      ${lines.map((line, i) => `
        <text x="35"
              y="${165 + i * 31}"
              fill="#56687d"
              font-size="18"
              font-family="monospace">
          ${i + 1}
        </text>

        <text x="98"
              y="${165 + i * 31}"
              font-size="21"
              font-family="Consolas, monospace"
              xml:space="preserve">
          ${highlightCode(line)}
        </text>
      `).join("")}

      <!-- STATUS BAR -->

      <rect y="${height - 40}"
            width="1200"
            height="40"
            fill="#162638"/>

      <text x="25"
            y="${height - 14}"
            fill="#00e9bd"
            font-size="16"
            font-family="Arial">
        ${escapeCode(language)} | UTF-8 | Code Preview
      </text>

      <text x="1170"
            y="${height - 14}"
            text-anchor="end"
            fill="#aab7ca"
            font-size="16"
            font-family="Arial">
        Vengababu
      </text>

    </svg>
  `;

  return (
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(svg)
  );
};



const inventoryCode = createCodeVisual(
  "inventory/views.py",
  "Python / Django REST Framework",
  "Inventory Management - REST API",
  `
from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated

from .models import Product
from .serializers import ProductSerializer

class InventoryViewSet(viewsets.ModelViewSet):

    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        warehouse = self.request.query_params.get("warehouse")

        if warehouse:
            return self.queryset.filter(
                warehouse_id=warehouse
            )

        return self.queryset
`
);



const foodDeliveryCode = createCodeVisual(
  "orders/payments.py",
  "Python / Django / Razorpay",
  "Food & Grocery Delivery - Payment API",
  `
import razorpay

from django.conf import settings

def create_payment(order):

    client = razorpay.Client(
        auth=(
            settings.RAZORPAY_KEY_ID,
            settings.RAZORPAY_KEY_SECRET
        )
    )

    payment_order = client.order.create({
        "amount": int(order.total_amount * 100),
        "currency": "INR",
        "receipt": str(order.id)
    })

    return payment_order
`
);



const ragChartCode = createCodeVisual(
  "rag/services.py",
  "Python / RAG / LLM",
  "RAG - Document Question Answering",
  `
def generate_answer(question):

    # Retrieve relevant document content

    documents = retrieve_documents(question)

    context = build_context(documents)

    # Generate a context-based response

    response = generate_llm_response(
        question=question,
        context=context
    )

    # Return structured API response

    return {
        "question": question,
        "answer": response,
        "sources": documents
    }
`
);

const portfolioCode = svgImage(`
  <defs>
    <linearGradient id="dsaBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0f1720"/>
      <stop offset="100%" stop-color="#081018"/>
    </linearGradient>

    <linearGradient id="cardBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#131f2d"/>
      <stop offset="100%" stop-color="#0b141d"/>
    </linearGradient>
  </defs>

  <!-- MAIN BACKGROUND -->
  <rect width="800" height="500" fill="url(#dsaBg)"/>

  <!-- TITLE -->
  <text x="40" y="55"
        fill="#00e9bd"
        font-size="18"
        font-weight="bold"
        letter-spacing="3">
    DSA VISUAL
  </text>

  <text x="40" y="95"
        fill="white"
        font-size="32"
        font-weight="bold">
    Data Structures &amp; Algorithms
  </text>

  <!-- ARRAY CARD -->
  <rect x="40" y="130" width="340" height="135"
        rx="16" fill="url(#cardBg)" stroke="#1d3346"/>

  <text x="60" y="160"
        fill="#00e9bd"
        font-size="18"
        font-weight="bold">
    Array
  </text>

  ${[12, 4, 27, 9, 15].map((item, i) => `
    <rect x="${60 + i * 56}" y="185"
          width="46" height="46"
          rx="8"
          fill="#152738"
          stroke="#284056"/>
    <text x="${83 + i * 56}" y="213"
          text-anchor="middle"
          fill="white"
          font-size="18"
          font-weight="bold">
      ${item}
    </text>
  `).join("")}

  <!-- LINKED LIST CARD -->
  <rect x="420" y="130" width="340" height="135"
        rx="16" fill="url(#cardBg)" stroke="#1d3346"/>

  <text x="440" y="160"
        fill="#00e9bd"
        font-size="18"
        font-weight="bold">
    Linked List
  </text>

  ${["10", "25", "38", "42"].map((item, i) => `
    <rect x="${440 + i * 70}" y="192"
          width="44" height="36"
          rx="8"
          fill="#152738"
          stroke="#284056"/>
    <text x="${462 + i * 70}" y="215"
          text-anchor="middle"
          fill="white"
          font-size="16"
          font-weight="bold">
      ${item}
    </text>
    ${i < 3 ? `
      <path d="M${485 + i * 70} 210 H${505 + i * 70}"
            stroke="#00e9bd"
            stroke-width="3"/>
      <path d="M${505 + i * 70} 210 l-8 -5"
            stroke="#00e9bd"
            stroke-width="3"
            fill="none"/>
      <path d="M${505 + i * 70} 210 l-8 5"
            stroke="#00e9bd"
            stroke-width="3"
            fill="none"/>
    ` : ""}
  `).join("")}

  <!-- BINARY TREE CARD -->
  <rect x="40" y="295" width="340" height="165"
        rx="16" fill="url(#cardBg)" stroke="#1d3346"/>

  <text x="60" y="325"
        fill="#00e9bd"
        font-size="18"
        font-weight="bold">
    Binary Tree
  </text>

  <!-- Tree lines -->
  <path d="M210 350 L150 390" stroke="#00e9bd" stroke-width="3"/>
  <path d="M210 350 L270 390" stroke="#00e9bd" stroke-width="3"/>
  <path d="M150 390 L115 430" stroke="#00e9bd" stroke-width="3"/>
  <path d="M150 390 L185 430" stroke="#00e9bd" stroke-width="3"/>
  <path d="M270 390 L235 430" stroke="#00e9bd" stroke-width="3"/>
  <path d="M270 390 L305 430" stroke="#00e9bd" stroke-width="3"/>

  ${[
    [210, 350, "50"],
    [150, 390, "30"],
    [270, 390, "70"],
    [115, 430, "20"],
    [185, 430, "40"],
    [235, 430, "60"],
    [305, 430, "80"]
  ].map(([cx, cy, val]) => `
    <circle cx="${cx}" cy="${cy}" r="20"
            fill="#152738"
            stroke="#00e9bd"
            stroke-width="3"/>
    <text x="${cx}" y="${cy + 6}"
          text-anchor="middle"
          fill="white"
          font-size="14"
          font-weight="bold">
      ${val}
    </text>
  `).join("")}

  <!-- ALGORITHM CARD -->
  <rect x="420" y="295" width="340" height="165"
        rx="16" fill="url(#cardBg)" stroke="#1d3346"/>

  <text x="440" y="325"
        fill="#00e9bd"
        font-size="18"
        font-weight="bold">
    Algorithms
  </text>

  <text x="440" y="360"
        fill="white"
        font-size="18"
        font-weight="bold">
    • Searching
  </text>

  <text x="440" y="392"
        fill="white"
        font-size="18"
        font-weight="bold">
    • Sorting
  </text>

  <text x="440" y="424"
        fill="white"
        font-size="18"
        font-weight="bold">
    • Recursion
  </text>

  <text x="440" y="456"
        fill="white"
        font-size="18"
        font-weight="bold">
    • Dynamic Programming
  </text>
`);


export const projectCodeVisuals = {
  project1: inventoryCode,
  project2: foodDeliveryCode,
  project3: ragChartCode,
  project4: portfolioCode,
};

// ==========================================
// DSA VISUAL FOR ABOUT ME SECTION
// ==========================================

export const dsaVisual =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg"
         width="600"
         height="750"
         viewBox="0 0 600 750"
         font-family="Arial, sans-serif">

      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="#101e28"/>
          <stop offset="1" stop-color="#090e15"/>
        </linearGradient>

        <radialGradient id="glow">
          <stop stop-color="#00e9bd" stop-opacity=".18"/>
          <stop offset="1" stop-color="#00e9bd" stop-opacity="0"/>
        </radialGradient>

        <pattern id="grid" width="30" height="30"
                 patternUnits="userSpaceOnUse">
          <path d="M30 0H0V30"
                fill="none"
                stroke="#263641"
                stroke-width=".5"/>
        </pattern>
      </defs>

      <rect width="600" height="750" fill="url(#bg)"/>
      <rect width="600" height="750" fill="url(#grid)"/>

      <circle cx="300" cy="350" r="280" fill="url(#glow)"/>

      <text x="300" y="65"
            text-anchor="middle"
            fill="#00e9bd"
            font-size="15"
            letter-spacing="5">
        PROBLEM SOLVING
      </text>

      <text x="300" y="110"
            text-anchor="middle"
            fill="#ffffff"
            font-size="33"
            font-weight="bold">
        Data Structures
      </text>

      <text x="300" y="150"
            text-anchor="middle"
            fill="#ffffff"
            font-size="33"
            font-weight="bold">
        &amp; Algorithms
      </text>

      <!-- BINARY SEARCH TREE -->

      <g stroke="#00e9bd"
         stroke-width="2.5"
         opacity=".85">

        <path d="M300 225 L175 335"/>
        <path d="M300 225 L425 335"/>

        <path d="M175 335 L105 445"/>
        <path d="M175 335 L245 445"/>

        <path d="M425 335 L355 445"/>
        <path d="M425 335 L495 445"/>

      </g>

      ${[
        [300, 225, 50],
        [175, 335, 30],
        [425, 335, 70],
        [105, 445, 20],
        [245, 445, 40],
        [355, 445, 60],
        [495, 445, 80]
      ].map(([x, y, n]) => `
        <circle cx="${x}" cy="${y}"
                r="33"
                fill="#122b33"
                stroke="#00e9bd"
                stroke-width="2.5"/>

        <text x="${x}" y="${y + 8}"
              text-anchor="middle"
              font-size="23"
              font-weight="bold"
              fill="#ffffff">
          ${n}
        </text>
      `).join("")}

      <!-- SORTING VISUAL -->

      <text x="50" y="530"
            fill="#00e9bd"
            font-size="18"
            font-weight="bold">
        Sorting Algorithms
      </text>

      ${[35, 50, 65, 80, 100, 120, 140].map((h, i) => `
        <rect x="${55 + i * 72}"
              y="${680 - h}"
              width="44"
              height="${h}"
              rx="5"
              fill="${i % 2 === 0 ? "#00e9bd" : "#268da5"}"/>
      `).join("")}

      <path d="M40 692 H560" stroke="#34505a"/>

      <text x="300" y="725"
            text-anchor="middle"
            fill="#a8b9c2"
            font-size="16">
        Trees · Graphs · Searching · Sorting
      </text>

    </svg>
  `);

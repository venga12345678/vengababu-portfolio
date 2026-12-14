
function SkillVisual({ type }) {
  if (type === "microservices") {
    return (
      <svg
        viewBox="0 0 400 470"
        className="skill-visual"
        role="img"
        aria-label="Microservices Architecture"
      >
        <g textAnchor="middle">

          <text
            x="200" y="42"
            fill="#00e9bd"
            fontSize="11"
            letterSpacing="3"
          >
            DISTRIBUTED SYSTEMS
          </text>

          <text
            x="200" y="77"
            fill="#ffffff"
            fontSize="27"
            fontWeight="600"
          >
            Microservices
          </text>

          <text
            x="200" y="107"
            fill="#ffffff"
            fontSize="27"
            fontWeight="600"
          >
            Architecture
          </text>

          {/* CLIENT APPLICATION */}

          <rect
            x="139" y="135"
            width="122" height="37"
            rx="7"
            fill="#263936"
            stroke="#00e9bd"
          />

          <text
            x="200" y="158"
            fill="#ffffff"
            fontSize="12"
          >
            Client Application
          </text>

          {/* API GATEWAY */}

          <path
            d="M200 172V192"
            stroke="#00e9bd"
            strokeWidth="1.5"
          />

          <rect
            x="110" y="192"
            width="180" height="43"
            rx="7"
            fill="#00e9bd"
          />

          <text
            x="200" y="218"
            fill="#111111"
            fontSize="15"
            fontWeight="600"
          >
            API Gateway
          </text>

          {/* SERVICE CONNECTIONS */}

          <path
            d="M200 235V257 M75 257H325
               M75 257V278 M200 257V278 M325 257V278"
            fill="none"
            stroke="#00e9bd"
            strokeWidth="1.5"
          />

          {/* MICROSERVICES */}

          {[
            "Authentication",
            "Product",
            "Warehouse",
          ].map((service, i) => (

            <g key={service}>

              <rect
                x={19 + i * 125}
                y="278"
                width="112"
                height="72"
                rx="7"
                fill="#1a2422"
                stroke="#397467"
              />

              {[0, 1].map((row) => (
                <rect
                  key={row}
                  x={55 + i * 125}
                  y={289 + row * 14}
                  width="40"
                  height="10"
                  rx="2"
                  fill="none"
                  stroke="#00e9bd"
                />
              ))}

              <text
                x={75 + i * 125}
                y="333"
                fontSize="11"
                fill="#ffffff"
              >
                {service}
              </text>

              <path
                d={`M${75 + i * 125} 350V369`}
                stroke="#00e9bd"
              />

              {/* DATABASE */}

              <rect
                x={57 + i * 125}
                y="375"
                width="36"
                height="28"
                fill="#1b3530"
                stroke="#00e9bd"
              />

              <ellipse
                cx={75 + i * 125}
                cy="403"
                rx="18"
                ry="6"
                fill="#1b3530"
                stroke="#00e9bd"
              />

              <ellipse
                cx={75 + i * 125}
                cy="375"
                rx="18"
                ry="6"
                fill="#1b3530"
                stroke="#00e9bd"
              />

            </g>

          ))}

          <text
            x="200"
            y="446"
            fill="#9bb6ae"
            fontSize="12"
          >
            Django REST Framework · Docker
          </text>

        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 510"
      className="skill-visual"
      role="img"
      aria-label="REST API Development"
    >

      <text
        x="200" y="45"
        textAnchor="middle"
        fill="#00e9bd"
        fontSize="11"
        letterSpacing="3"
      >
        BACKEND ENGINEERING
      </text>

      <text
        x="200" y="88"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="32"
        fontWeight="700"
      >
        REST API
      </text>

      <text
        x="200" y="121"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="27"
        fontWeight="600"
      >
        Development
      </text>

      {/* API WORKSPACE */}

      <rect
        x="22" y="151"
        width="356" height="280"
        rx="12"
        fill="#101514"
        stroke="#344943"
      />

      <path
        d="M22 187H378"
        stroke="#344943"
      />

      {["#ff6464", "#e8bd54", "#00e9bd"].map(
        (color, i) => (
          <circle
            key={color}
            cx={40 + i * 15}
            cy="169"
            r="4"
            fill={color}
          />
        )
      )}

      <text
        x="202" y="173"
        fontSize="11"
        textAnchor="middle"
        fill="#aaaaaa"
      >
        API Workspace
      </text>

      {/* HTTP METHODS */}

      {["GET", "POST", "PUT", "DELETE"].map(
        (method, i) => (

          <g key={method}>

            <rect
              x={35 + i * 83}
              y="205"
              width="73"
              height="27"
              rx="4"
              fill="#223832"
            />

            <text
              x={71.5 + i * 83}
              y="222"
              fill="#00e9bd"
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
            >
              {method}
            </text>

          </g>

        )
      )}

      <text
        x="38" y="259"
        fontSize="12"
        fill="#00e9bd"
      >
        GET
      </text>

      <text
        x="80" y="259"
        fontSize="12"
        fill="#ffffff"
      >
        /api/products/
      </text>

      {/* SUCCESS RESPONSE */}

      <rect
        x="277" y="244"
        width="84" height="23"
        rx="4"
        fill="#1b3b30"
      />

      <text
        x="319" y="259"
        textAnchor="middle"
        fill="#00e9bd"
        fontSize="10"
      >
        200 OK
      </text>

      {/* JSON RESPONSE */}

      <g
        fontFamily="monospace"
        fontSize="13"
      >

        <text x="40" y="295" fill="#ffffff">
          {"{"}
        </text>

        <text x="56" y="320" fill="#7fcbff">
          {'"status": '}
          <tspan fill="#00e9bd">
            {'"success",'}
          </tspan>
        </text>

        <text x="56" y="345" fill="#7fcbff">
          {'"data": '}
          <tspan fill="#e4be87">
            [...]
          </tspan>
        </text>

        <text x="40" y="370" fill="#ffffff">
          {"}"}
        </text>

      </g>

      <path
        d="M38 389H361"
        stroke="#344943"
      />

      <text
        x="38" y="410"
        fill="#aab9b6"
        fontSize="11"
      >
        JSON Response · JWT Authentication
      </text>

      <text
        x="200" y="466"
        textAnchor="middle"
        fill="#00e9bd"
        fontSize="15"
        fontWeight="600"
      >
        Python + Django REST Framework
      </text>

      <text
        x="200" y="486"
        textAnchor="middle"
        fill="#aaaaaa"
        fontSize="11"
      >
        Secure · Scalable · Reliable
      </text>

    </svg>
  );
}

export default SkillVisual;

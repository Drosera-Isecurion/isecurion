const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const contactForm = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const result = await response.json();
    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
        errors: result.errors,
      };
    }

    return {
      status: response.status,
      success: true,
      message: result.message || "Your message has been sent successfully.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      success: false,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

// this is for aiaugmented

export const aiaugmented = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/ai-augmented`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
        errors: result.errors,
      };
    }
    return {
      status: response.status,
      success: true,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};
// this is for breach attack simulation
export const breachAttackSimulation = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/breach-attack-simulation`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const redTeamAssessment = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/red-team`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

// phishing simulation
export const phishingSimulation = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/phishing-simulation`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

// Manages security service
export const managesSecurityService = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/managed-security-service`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

// this is for dpo services
export const dpoServices = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/dpo-service`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const dpdp = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/dpdp`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const vcsio = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/vciso`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const iso27001api = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/iso27001`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const irda = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/irda-audit`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const rbiAudit = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/rbi-audit`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const aadharAudit = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/aadhar-audit`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const bseNseAudit = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/bse-nse-audit`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const cicraAudit = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/cicra-audit`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const socCompliance = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/soc-compliance`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
        errors: result.errors,
      };
    }
    return {
      status: response.status,
      success: true,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const doraCompliance = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/dora-compliance`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const marketSocSebi = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/market-soc-sebi`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

// from this insights

export const mcpCompliance = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/mcp-compliance`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const usa = async (data) => {
  try {
    const response = await fetch(
      `${API_URL}/api/penetration-testing-vapt-services-usa`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    );

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};
export const penetrationTestingServiceUk = async (data) => {
  try {
    const response = await fetch(
      `${API_URL}/api/penetration-testing-vapt-services-uk`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    );

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const penetrationTestingVaptServicesAustralia = async (data) => {
  try {
    const response = await fetch(
      `${API_URL}/api/penetration-testing-vapt-services-australia`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    );

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};
export const penetrationTestingVaptServicesGcc = async (data) => {
  try {
    const response = await fetch(
      `${API_URL}/api/penetration-testing-vapt-services-gcc`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    );

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};
// 6
export const masTrmComplianceServicesSingapore = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/mas-trm-compliance-service`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};
// 7
export const penetrationTestingVaptServicesSingapore = async (data) => {
  try {
    const response = await fetch(
      `${API_URL}/api/penetration-testing-vapt-services-singapore`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    );

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};
// 8
export const crestAccrediationPenetrationTesting = async (data) => {
  try {
    const response = await fetch(
      `${API_URL}/api/crest-accreditation-penetration-testing`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    );

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};
// 11
export const kuwaitVaptServices = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/kuwait-vapt-services`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const saudiArabiaVaptServices = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/saudi-arabia-vapt-services`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const vcisoServices = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/vcisoservices`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};
export const phishingSimulationGuide = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/phishingsimulation`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const droseraphishing = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/drosera-phishing`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const bestAiRedTeamingServices = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/best-ai-red-teaming`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const dataProtectionDpoCompliance = async (data) => {
  try {
    const response = await fetch(
      `${API_URL}/api/data-protection-dpo-compliance`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    );

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const submitCscrfQuote = async (data) => {
  try {
    const response = await fetch(
      `${API_URL}/api/sebi-cscrf-audit-cert-in-empanelled-firm`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    );

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const redTeanServices2025 = async (data) => {
  try {
    const response = await fetch(
      `${API_URL}/api/red-team-assessment-services`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    );

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const certInEmpanelment = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/cert-in-empanelment`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const marketSocSebiServices = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/market-soc-sebi-services`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const cyberSecurityVaptServicesBangalore = async (data) => {
  try {
    const response = await fetch(
      `${API_URL}/api/cybersecurity-vapt-services-bangalore`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    );

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};
export const cyberSecurityVaptServicesMumbai = async (data) => {
  try {
    const response = await fetch(
      `${API_URL}/api/cybersecurity-vapt-services-mumbai`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    );

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const certInFiuCryptoCompliance = async (data) => {
  try {
    const response = await fetch(
      `${API_URL}/api/cert-in-fiu-crypto-compliance`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    );

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const owaspGenaiSecurity = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/owasp-genai-security`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const cyberAttackBreachResponse = async (data) => {
  try {
    const response = await fetch(
      `${API_URL}/api/cyber-attack-breach-response`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    );

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const cyberSecurityVaptServicesAhmedabad = async (data) => {
  try {
    const response = await fetch(
      `${API_URL}/api/cybersecurity-vapt-services-ahmedabad`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    );

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const cyberSecurityVaptServicesNoida = async (data) => {
  try {
    const response = await fetch(
      `${API_URL}/api/cybersecurity-vapt-services-noida`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    );

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};
export const cyberSecurityVaptServicesKolkata = async (data) => {
  try {
    const response = await fetch(
      `${API_URL}/api/cybersecurity-vapt-services-kolkata`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    );

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const whyMsspImportant = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/why-mssp-important`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const uaeVaptCyberSecurityCompliance = async (data) => {
  try {
    const response = await fetch(
      `${API_URL}/api/vapt-cybersecurity-compliance-uae`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    );

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const cyberSecurityVaptServicesqatar = async (data) => {
  try {
    const response = await fetch(
      `${API_URL}/api/cybersecurity-vapt-services-qatar`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    );

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

// services api

export const aiSecurityServices = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/ai-security-services`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const uaeVaspComplianceAdvisory = async (data) => {
  try {
    const response = await fetch(
      `${API_URL}/api/uae-vasp-compliance-advisory`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    );

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const cscrfAudit = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/cscrf-audit`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const fiuIndCryptoExchangeAudit = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/fiu-ind-crypto-exchange`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const certInUpiComplianceAudit = async (data) => {
  try {
    const response = await fetch(
      `${API_URL}/api/cert-in-upi-compliance-audit`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    );

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const abdmWasaTesting = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/abdm-wasa-testing`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const ildcAuditServices = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/ildc-audit-services`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const iso42001Compliance = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/iso-42001-compliance`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const devSecops = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/devsecops`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const incidentResponse = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/incident-response`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const cyberSecurityManpowerConsulting = async (data) => {
  try {
    const response = await fetch(
      `${API_URL}/api/cybersecurity-manpower-consulting`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    );

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const automotiveCybersecurityServices = async (data) => {
  try {
    const response = await fetch(
      `${API_URL}/api/automotive-cybersecurity-services`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    );

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const ddos = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/ddos-testing-service`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const aiMcpSecurityService = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/ai-mcp-security-services`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const ransomwareNegotiationServices = async (data) => {
  try {
    const response = await fetch(
      `${API_URL}/api/ransomware-negotiation-services`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      },
    );

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const resourceAugmentation = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/resource-augmentation`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const vcisoSaasAiStartupsUsa = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/vciso-saas-ai-startups-usa`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const llmAiApplicationPenetrationTesting = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/llm-ai-application-penetration-testing`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const aiPoweredCyberattacksOnIndianBanks = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/ai-powered-cyberattacks-on-indian-banks`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const cyberIncidentResponseDigitalForensics = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/cyber-incident-response-digital-forensics`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const artexAiBasedPentestCompanyIndia = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/artex-ai-based-pentest-company-india`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

export const rbiDigitalBankingChannelsAmendment2026 = async (data) => {
  try {
    const response = await fetch(`${API_URL}/api/rbi-digital-banking-channels-amendment-2026`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        status: response.status,
        message: result.message || "Failed to submit contact form.",
      };
    }
    return {
      status: response.status,
      message:
        result.message ||
        "Thank you for contacting ISECURION! Our team will get back to you soon.",
    };
  } catch (error: unknown) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Internal server error.",
    };
  }
};

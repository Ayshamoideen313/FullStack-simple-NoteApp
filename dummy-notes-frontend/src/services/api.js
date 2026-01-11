const API_URL = "http://localhost:5111/api";

export const registerUserApi = async (data) => {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
  
    const result = await res.json();
  
    if (!res.ok) {
      // backend error (400, 500 etc)
      throw new Error(result.message || "Registration failed");
    }
  
    return result; // success only
  };
  
// ========login api
export const loginUserApi = async (data) => {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
  
    const result = await res.json();
  
    if (!res.ok) {
      // backend sent error (401, 400, etc)
      throw new Error(result.message || "Login failed");
    }
  
    return result; // success only
  };
  
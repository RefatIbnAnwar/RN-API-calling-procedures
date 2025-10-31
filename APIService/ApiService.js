export class ApiService {
  static async get(url) {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error("Network response was not okay");
      return await response.json();
    } catch (error) {
      throw error;
    }
  }

  static async post(url, data) {
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      return await response.json();
    } catch (error) {
      throw error;
    }
  }

  static async put(url, data) {
    try {
      const response = await fetch(url, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      return await response.json();
    } catch (error) {
      throw error;
    }
  }

  static async delete(url) {
    try {
      const response = await fetch(url, {
        method: "DELETE",
      });
      return await response.json();
    } catch (error) {
      throw error;
    }
  }
}

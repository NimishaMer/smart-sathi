import axios from "axios";

export const getSubject = async (paramsData) => {
  try {
    const response = await axios.get("/standard_subject", {
      params: paramsData,
    });
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || "Error fetching Path Material"
    );
  }
};

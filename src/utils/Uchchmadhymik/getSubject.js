import axios from "axios";
import { API_BASE_URL } from "../../config/api";

export const getSubject = async (paramsData) => {
  try {
    const response = await axios.get(`${API_BASE_URL}standard_subject`, {
      params: paramsData,
    });
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || "Error fetching Subject Data"
    );
  }
};

export const getSubjectsByStandardAndStream = async (standard, stream) => {
  try {
    const response = await axios.get(`${API_BASE_URL}uchchmadhyamik_subjects`, {
      params: {
        standard: standard,
        stream: stream
      }
    });
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || "Error fetching Higher Secondary Subjects"
    );
  }
};

export const getStreamNames = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}stream_names`);
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || "Error fetching Stream Names"
    );
  }
};

import api from "./axios";

export const generateEmail = async (
	bullets: string | string[],
	tone: string
) => {
	const res = await api.post("/email", {
		bullets,
		tone,
	});

	return res.data;
};

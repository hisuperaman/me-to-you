export const isLoggedIn = () =>
	!!getAuthToken();

export const onLogout = () => {
	window.localStorage.clear();
}

export const getAuthToken = (): string | null =>
	window.localStorage.getItem("token");
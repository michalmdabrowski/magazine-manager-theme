import { createContext, ReactNode, useContext, useReducer } from 'react';
import SnackbarContext from './snackbar-context';
import { sendLoginRequest } from '../web/auth-api';
import jwt_decode from 'jwt-decode';
import { useRouter } from 'next/router';
import BillingAddress from '@/model/BillingAddress';

type AuthContextType = {
	token: string | null;
	email: string | null;
	id: number | null;
	firstName: string | null;
	lastName: string | null;
	login: (login: string, password: string) => void;
	logout: () => void;
	subscription: any;
	isLoggedIn: () => boolean;
	setFirstName: (firstName: string) => void;
	billingAddress: BillingAddress;
	setBillingAddress: (billingAddress: BillingAddress) => void;
	setSubscriptionUpdate: (subscriptionData: any) => void;
};

type ActionType = {
	type: string;
	value?: any;
};

const LOGIN = 'setLogin';
const SET_FIRST_NAME = 'setFirstName';
const SET_BILLING_ADDRESS = 'setBillingAddress';
const SET_SUBSCRIPTION_UPDATE = 'SET_SUBSCRIPTION_UPDATE';
const LOGOUT = 'setLogout';
const USER = 'USER';

const SUBSCRIPTIONS_ID = 21;

const INITIAL_AUTH_STATE: AuthContextType = {
	token: null,
	email: null,
	id: null,
	firstName: null,
	lastName: null,
	login: (login: string, password: string) => {},
	logout: () => {},
	subscription: null,
	isLoggedIn: () => false,
	setFirstName: (firstName: string) => {},
	billingAddress: {} as BillingAddress,
	setBillingAddress: (billingAddress: BillingAddress) => {},
	setSubscriptionUpdate: (subscriptionData: any) => {},
};

const getSubscription = (subscriptionData: any[]) => {
	if (subscriptionData[0] && subscriptionData[0].subscription_end_time) {
		const today = new Date();
		const endDate = new Date(subscriptionData[0].subscription_end_time);

		if (endDate > today) {
			return {
				...subscriptionData,
				validSubscription: true,
			};
		} else {
			return {
				...subscriptionData,
				validSubscription: false,
			};
		}
	} else {
		return {
			validSubscription: false,
		};
	}
};

const authReducer = (state: AuthContextType, action: ActionType): AuthContextType => {
	switch (action.type) {
		case LOGIN: {
			return {
				...state,
				token: action.value.token,
				email: action.value.email,
				id: action.value.id,
				firstName: action.value.firstName,
				lastName: action.value.lastName,
				billingAddress: action.value.billingAddress,
				subscription: getSubscription(action.value.subscription),
			};
		}
		case LOGOUT: {
			return {
				...state,
				token: null,
				email: null,
				id: null,
				firstName: null,
				lastName: null,
				billingAddress: {} as BillingAddress,
				subscription: null,
			};
		}
		case SET_FIRST_NAME: {
			return {
				...state,
				firstName: action.value,
			};
		}
		case SET_BILLING_ADDRESS: {
			return {
				...state,
				billingAddress: action.value,
			};
		}
		case SET_SUBSCRIPTION_UPDATE: {
			return {
				...state,
				subscription: getSubscription(action.value),
			};
		}
		default:
			return state;
	}
};

const getInitialState = () => {
	const userJson = typeof window !== 'undefined' ? localStorage.getItem(USER) : false;
	if (userJson) {
		const user = JSON.parse(userJson);
		try {
			const userData = jwt_decode(user.token) as any;
			if (userData.exp > Math.round(Date.now() / 1000)) {
				return {
					...INITIAL_AUTH_STATE,
					token: user.token,
					email: user.email,
					id: user.id,
					firstName: user.firstName,
					lastName: user.lastName,
					subscription: user.subscription,
					billingAddress: user.billingAddress,
				};
			}
		} catch (error) {
			console.log(error);
		}
	}
	return INITIAL_AUTH_STATE;
};

export const AuthContextProvider = ({ children }: { children: ReactNode }) => {
	const [authState, dispatch] = useReducer(authReducer, getInitialState());
	const { setMsg } = useContext(SnackbarContext);
	const router = useRouter();

	const setFirstName = (firstName: string) => {
		dispatch({ type: SET_FIRST_NAME, value: firstName });
		refreshDataInStore({ firstName });
	};

	const setBillingAddress = (billingAddress: BillingAddress) => {
		dispatch({ type: SET_BILLING_ADDRESS, value: billingAddress });
		refreshDataInStore({ billingAddress });
	};

	const setSubscriptionUpdate = (subscriptionData: any) => {
		dispatch({ type: SET_SUBSCRIPTION_UPDATE, value: subscriptionData });
		refreshDataInStore(subscriptionData, SET_SUBSCRIPTION_UPDATE);
	};

	const refreshDataInStore = (data: any, type?: any) => {
		if (type === SET_SUBSCRIPTION_UPDATE) {
			const user = {
				token: authState.token,
				firstName: authState.firstName,
				lastName: authState.lastName,
				email: authState.email,
				id: authState.id,
				subscription: getSubscription(data),
				billingAddress: authState.billingAddress,
			};
			if (typeof window !== 'undefined') {
				localStorage.removeItem(USER);
				localStorage.setItem(USER, JSON.stringify(user));
			}
		} else {
			const user = {
				token: authState.token,
				firstName: authState.firstName,
				lastName: authState.lastName,
				email: authState.email,
				id: authState.id,
				subscription: authState.subscription,
				billingAddress: authState.billingAddress,
				...data,
			};
			if (typeof window !== 'undefined') {
				localStorage.removeItem(USER);
				localStorage.setItem(USER, JSON.stringify(user));
			}
		}
	};

	const isLoggedIn = () => {
		if (authState.token) {
			try {
				const userData = jwt_decode(authState.token) as any;
				if (userData.exp > Math.round(Date.now() / 1000)) {
					return true;
				}
			} catch (error) {
				console.log(error);
			}
		}
		if (typeof window !== 'undefined') {
			localStorage.removeItem(USER);
			dispatch({ type: LOGOUT });
		}
		return false;
	};

	const login = (username: string, password: string) => {
		sendLoginRequest(username, password, (error) => setMsg({ msg: 'Niepoprawny login lub hasło', severity: 'error' }))
			.then((data) => {
				if (data) {
					if (data.message) {
						setMsg({ msg: data.message, severity: 'warning' });
					} else {
						const userData = jwt_decode(data.token) as any;
						const user = {
							token: data.token,
							firstName: data.firstName,
							lastName: data.lastName,
							email: data.email,
							id: data.id,
							subscription: getSubscription(userData.subscription),
							billingAddress: userData.billingAddress,
						};
						localStorage.setItem(USER, JSON.stringify(user));
						dispatch({ type: LOGIN, value: { ...user } });
						if (typeof window !== 'undefined') {
							const loginTag = localStorage.getItem('LOGIN_TAG');
							const hasHistory = window.history.length > 1;
							if (loginTag === 'login_page') {
								localStorage.removeItem('LOGIN_TAG');
								router.push('/profil');
							} else if (hasHistory) {
								router.back();
							} else {
								router.push('/');
							}
						} else {
							router.push('/');
						}
					}
				}
			})
			.catch((error) => {
				setMsg({ msg: 'Wystąpił błąd podczas logowania. Spróbuj ponownie później! ' });
				console.log(error);
			});
	};

	const logout = () => {
		if (typeof window !== 'undefined') {
			localStorage.removeItem(USER);
			dispatch({ type: LOGOUT });
		}
	};

	const contextValue: AuthContextType = {
		...authState,
		login,
		logout,
		isLoggedIn,
		setFirstName,
		setBillingAddress,
		setSubscriptionUpdate,
	};
	return <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>;
};

const AuthContext = createContext<AuthContextType>({
	...INITIAL_AUTH_STATE,
});

export default AuthContext;

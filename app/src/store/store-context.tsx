import { createContext, ReactNode, useReducer } from 'react';

type Product = {
	productId: number | null;
	productName: string | null;
	price: number | null;
	tax: number | null;
	eventId: number | null;
};

type StoreContextType = {
	product: Product | null;
	setProduct: (product: any, tax: number, eventId?: number) => void;
	clearProduct: () => void;
};

type ActionType = {
	type: string;
	value?: any;
};

const SET_PRODUCT = 'setProduct';
const CLEAR_PRODUCT = 'clearProduct';
const PRODUCT = 'product';

const INITIAL_STORE_STATE: StoreContextType = {
	product: {} as Product,
	setProduct: () => {},
	clearProduct: () => {},
};

const storeReducer = (state: StoreContextType, action: ActionType): StoreContextType => {
	switch (action.type) {
		case SET_PRODUCT: {
			return {
				...state,
				product: {
					productId: action.value.id,
					productName: action.value.name,
					price: +action.value.price,
					tax: +action.value.tax,
					eventId: +action.value.eventId,
				},
			};
		}
		case CLEAR_PRODUCT: {
			return {
				...state,
				product: {
					productId: null,
					productName: null,
					price: null,
					tax: null,
					eventId: null,
				},
			};
		}
		default:
			return state;
	}
};

const getInitialState = () => {
	const productJson = typeof window !== 'undefined' ? localStorage.getItem(PRODUCT) : false;
	if (productJson) {
		const product = JSON.parse(productJson);
		try {
			return {
				...INITIAL_STORE_STATE,
				product: {
					productId: product.id,
					productName: product.name,
					price: +product.price,
					tax: +product.tax,
					eventId: +product.eventId,
				},
			};
		} catch (error) {
			console.log(error);
		}
	}
	return INITIAL_STORE_STATE;
};

export const StoreContextProvider = ({ children }: { children: ReactNode }) => {
	const [storeState, dispatch] = useReducer(storeReducer, getInitialState());

	const setProduct = (product: any, tax: number, eventId?: number) => {
		localStorage.setItem(PRODUCT, JSON.stringify({ ...product, tax, eventId }));
		dispatch({ type: SET_PRODUCT, value: { ...product, tax, eventId } });
	};

	const clearProduct = () => {
		if (typeof window !== 'undefined') {
			localStorage.removeItem(PRODUCT);
		}
		dispatch({ type: CLEAR_PRODUCT });
	};

	const contextValue: StoreContextType = {
		...storeState,
		setProduct: setProduct,
		clearProduct: clearProduct,
	};
	return <StoreContext.Provider value={contextValue}>{children}</StoreContext.Provider>;
};

const StoreContext = createContext<StoreContextType>({
	...INITIAL_STORE_STATE,
});

export default StoreContext;

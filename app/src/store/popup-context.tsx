import { createContext, ReactNode, useEffect, useReducer } from 'react';
import PopUp from '@/model/PopUp';
import { getPopups } from '@/web/popup-api';

type PopupContextType = {
	popups: [];
	setPopups: (data: PopUp[]) => void;
};

type ActionType = {
	type: string;
	value: any;
};

const SET_POPUPS = 'setPopups';

const INITIAL_POPUP_STATE: PopupContextType = {
	popups: [],
	setPopups: (data: PopUp[]) => {},
};

const contentReducer = (state: PopupContextType, action: ActionType): PopupContextType => {
	switch (action.type) {
		case SET_POPUPS: {
			return {
				...state,
				popups: action.value,
			};
		}
		default:
			return state;
	}
};

export const PopupContextProvider = ({ children }: { children: ReactNode }) => {
	const [popupContext, dispatch] = useReducer(contentReducer, INITIAL_POPUP_STATE);

	const setPopups = (popups: PopUp[]) => {
		dispatch({ type: SET_POPUPS, value: popups });
	};

	useEffect(() => {
		getPopups()
			.then((response: any) => {
				if (response.status === 200) {
					const popups = response.data.map((p: any) => PopUp.fromApiResponse(p));
					dispatch({ type: SET_POPUPS, value: popups });
				} else {
					console.error('Wrong server response');
					console.error(response);
				}
			})
			.catch((exception) => {
				console.error('Exception occure while downloading popups');
				console.error(exception);
			});
	}, []);

	const contextValue: PopupContextType = {
		...popupContext,
		setPopups,
	};

	return <PopupContext.Provider value={contextValue}>{children}</PopupContext.Provider>;
};

const PopupContext = createContext<PopupContextType>({
	...INITIAL_POPUP_STATE,
});

export default PopupContext;

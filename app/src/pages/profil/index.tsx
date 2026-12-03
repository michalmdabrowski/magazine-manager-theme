import Head from 'next/head';
import React, { useContext, useEffect } from 'react';
import UserProfileHeader from '@/components/UserProfile/UserProfileHeader';
import AuthContext from '@/store/auth-context';
import UserProfileContainer from '@/components/UserProfile/UserProfileContainer';
import UserProfileTabs from '@/components/UserProfile/UserProfileTabs';
import { useRouter } from 'next/router';
import { loginPage } from '@/store/fixed-routing';
import CustomHead from '@/layout/CustomHead';

const Profile = () => {
	const authCtx = useContext(AuthContext);
	const router = useRouter();
	const appName = process.env.NEXT_PUBLIC_APP_NAME ? process.env.NEXT_PUBLIC_APP_NAME : '';
	const appUrl = process.env.NEXT_PUBLIC_APP_DOMAIN ? process.env.NEXT_PUBLIC_APP_DOMAIN : '';

	const canonical = appUrl + '/profil';

	const metaTags = {
		title: 'Profil',
		description: 'Profil użytkownika',
		image: '',
		slug: '/profil',
	};

	useEffect(() => {
		if (!authCtx.isLoggedIn()) {
			router.push(loginPage);
		}
	}, [authCtx.token]);

	return (
		<>
			<CustomHead
				pageTitle={`${appName} - Profil użytkownika`}
				canonical={canonical}
				description={'Profil użytkownika'}
				metaTags={metaTags}
			/>
			<main>
				<UserProfileContainer>
					<UserProfileHeader />
					<UserProfileTabs />
				</UserProfileContainer>
			</main>
		</>
	);
};

export default Profile;

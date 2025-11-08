import { clearPreference } from "@/src/redux/preferenceSlice";
import { RootState } from "@/src/redux/store";
import { signOut } from "@/src/redux/userSlice";
import { useNavigation } from "expo-router";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import Design from "./design";

const SummaryScreen: React.FC<any> = ({ }) => {
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const preference = useSelector((state: RootState) => state.preference);
    const { email } = useSelector((state: RootState) => state.user);

    const onPressEdit = () => {
      navigation.navigate('Preference' as never)
    }

    const handleSignOut = () => {
    dispatch(signOut());
    dispatch(clearPreference());
  };

    return (
        <Design
            navigation={navigation}
            handleSignOut={handleSignOut}
            email={email}
            preference={preference}
            onPressEdit={onPressEdit}
        />
    )
}

export default SummaryScreen;
import mockData from "../mock/mockData.json";

export const getWeeklyGoal = (userId) => {
    const user = mockData.find(
        (user) => user.id === userId
    );

    if (!user) {
        throw new Error("User not found");
    }

    const goal =
        user.weeklyGoal ??
        user.goal ??
        user.userInfos?.goal ??
        6;

    return goal;
};

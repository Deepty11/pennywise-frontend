import GridViewOutlined from "@mui/icons-material/GridViewOutlined";
import EqualizerOutlined from "@mui/icons-material/EqualizerOutlined";
import SyncAltOutlined from "@mui/icons-material/SyncAltOutlined";
import PersonOutlined from "@mui/icons-material/PersonOutlined";

export const ContentType = Object.freeze({
    DASHBOARD: "Dashboard",
    ANALYTICS: "Analytics",
    TRANSACTIONS: "Transactions",
    PROFILE: "Profile",
});

export const ContentTypeIcons = Object.freeze({
    [ContentType.DASHBOARD]: GridViewOutlined,
    [ContentType.ANALYTICS]: EqualizerOutlined,
    [ContentType.TRANSACTIONS]: SyncAltOutlined,
    [ContentType.PROFILE]: PersonOutlined,
});

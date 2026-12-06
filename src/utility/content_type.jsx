import {GridViewOutlined} from "@mui/icons-material";
import {EqualizerOutlined} from "@mui/icons-material";
import {SyncAltOutlined} from "@mui/icons-material";
import {PersonOutlined} from "@mui/icons-material";

export const ContentType = Object.freeze({
    DASHBOARD: 'Dashboard',
    ANALYTICS: 'Analytics',
    TRANSACTIONS: 'Transactions',
    PROFILE: 'Profile',
});

export const ContentTypeIcons = Object.freeze({
    [ContentType.DASHBOARD]: GridViewOutlined,
    [ContentType.ANALYTICS]: EqualizerOutlined,
    [ContentType.TRANSACTIONS]: SyncAltOutlined,
    [ContentType.PROFILE]: PersonOutlined,
});
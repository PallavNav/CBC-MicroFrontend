import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import { Stack } from "@mui/material";
import { Typography } from "@mui/material";
import Divider from "@mui/material/Divider";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import Drawer from "@mui/material/Drawer";
import { useTranslation } from "react-i18next";
export default function Details({ openDetails, closeDetails, details }: any) {
  const { t: langTranslate, i18n } = useTranslation();
  return (
    <Drawer anchor="right" open={openDetails} onClose={closeDetails(false)}>
      <Box
        sx={{ width: 500 }}
        component="span"
        role="presentation"
        // onClick={toggleDrawer(false)}
        // onKeyDown={toggleDrawer(false)}
      >
        <Box
          sx={{
            px: 5,
            pt: 3,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <Typography variant="h5" component="div" sx={{ lineHeight: "30px" }}>
            Details:
          </Typography>
          <CancelOutlinedIcon color="primary" onClick={closeDetails(false)} />
        </Box>
        <Divider sx={{ pt: 2 }} />
        <Box sx={{ px: 5, py: 3 }}>
          {Object.entries(details).map(([key, value]: any) => {
            return (
              <Stack spacing={1} sx={{ pb: 3 }}>
                {key == "DZ Features" ? (
                  <>
                    <Typography variant="h6" component="div">
                      {key}:
                    </Typography>
                    {value.map((features: any) => {
                      return (
                        <Typography variant="subtitle1" sx={{ pt: 0 }}>
                          {features.location} : {features.criteria}
                        </Typography>
                      );
                    })}
                  </>
                ) : (
                  <>
                    <Typography variant="h6" component="div">
                      {key}:
                    </Typography>
                    <Typography variant="subtitle1" sx={{ pt: 0 }}>
                      {value}
                    </Typography>
                  </>
                )}
              </Stack>
            );
          })}
        </Box>
      </Box>
    </Drawer>
  );
}

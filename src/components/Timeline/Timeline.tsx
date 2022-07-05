import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Collapse from "@mui/material/Collapse";
import IconButton from "@mui/material/IconButton";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import CircleIcon from "@mui/icons-material/Circle";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Grid from "@mui/material/Grid";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import { useTranslation } from "react-i18next";
import useObjectTranslation from "../../components/Translation/useObjectTranslation";
import "./Timeline.scss";

function Row(props: { row: any }) {
  const { row } = props;
  const [open, setOpen] = useState(false);
  const { t: langTranslate, i18n } = useTranslation();
  const { translateObject } = useObjectTranslation();

  const opensubTable = () => {
    return setOpen(!open);
  };
  return (
    <>
      <TableRow>
        <TableCell
          style={{
            borderBottom: "none",
            color: "#0078D6",
            lineHeight: "4px",
            right: "20px",
            width: "29%",
          }}
        >
          <Grid container direction="row" alignItems="center">
            <Grid item>
              <Box component="span" onClick={opensubTable}>
                <IconButton>
                  {open ? (
                    <KeyboardArrowUpIcon color="primary" />
                  ) : (
                    <KeyboardArrowDownIcon color="primary" />
                  )}
                </IconButton>
              </Box>
            </Grid>
            <Grid item>
              {Object.keys(row.attribute).map((key: any) => {
                return (
                  <Typography
                    variant="body2"
                    gutterBottom
                    sx={{ lineHeight: "1" }}
                  >
                    {langTranslate(key)}: {row.attribute[key]}
                  </Typography>
                );
              })}
            </Grid>
          </Grid>
          {/* <Box>
            <Box component="span"></Box>
            <Box component="span"></Box>
          </Box> */}
        </TableCell>

        {Object.keys(row.technicalModelYear).map((key: any) => {
          return (
            <TableCell style={{ width: "9%" }}>
              <IconButton>
                <CircleIcon color="disabled" className="circle" />
              </IconButton>
            </TableCell>
          );
        })}
      </TableRow>

      <TableRow>
        <TableCell
          id="cellWidth"
          style={{
            paddingBottom: open ? "" : 0,
            paddingTop: open ? "40px" : 0,
            borderBottom: "none",
            borderRight: "none",
          }}
          colSpan={1}
        >
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ margin: 1 }}>
              {/* <Typography
                variant="h6"
                gutterBottom
                component="div"
                color="primary"
              >
                View Details
              </Typography> */}
            </Box>
          </Collapse>
        </TableCell>

        {Object.keys(row.technicalModelYear).map((key: any) => {
          const countVal = Object.keys(row.technicalModelYear[key]).map(
            (key1: any) => {
              return row.technicalModelYear[key][key1].count;
            }
          );
          // const countVal = keyValPair.map((key: any, value: any) => {
          //   return key.val.mmvs.count;
          // });
          return (
            <TableCell
              style={{
                paddingBottom: 0,
                paddingTop: 0,
                right: "60%",
                borderRight: open ? "none" : "",
                backgroundColor: "#E8E8E8",
              }}
            >
              <Collapse in={open} timeout="auto" unmountOnExit>
                <Paper
                  elevation={0}
                  sx={{
                    position: "relative",
                    right: "60%",
                    textAlign: "center",
                    backgroundColor: "#E8E8E8",
                  }}
                >
                  <Box component="span">{countVal} MVVS</Box>
                </Paper>
              </Collapse>
            </TableCell>
          );
        })}
      </TableRow>
    </>
  );
}

export default function Timeline({ data }: any) {
  useEffect(() => {
    console.log("Timeline data:", data);
  });
  return (
    <Paper elevation={0} sx={{ p: "50px" }}>
      <Table className="timeline-header" aria-label="collapsible table">
        <TableHead>
          <TableRow>
            <TableCell style={{ color: "#0078D6" }}>
              All Vehicles Groups
            </TableCell>
            {(data.timeline || []).map((tl: any) => {
              return (
                <>
                  <TableCell>
                    <Box
                      sx={{
                        position: "relative",
                        bottom: "43px",
                        left: "-57px",
                        textAlign: "center",
                      }}
                    >
                      <Paper elevation={0}>
                        <Typography
                          variant="body2"
                          gutterBottom
                          sx={{ fontWeight: "700" }}
                        >
                          {tl.planningPeriod}
                        </Typography>
                        <Typography variant="body2" gutterBottom>
                          {tl.code}
                        </Typography>
                      </Paper>
                    </Box>
                  </TableCell>
                  {tl.technicalModelYears.map((tm: any) => {
                    return (
                      <TableCell>
                        <Box
                          sx={{
                            position: "relative",
                            bottom: "43px",
                            left: "-74px",
                            textAlign: "center",
                          }}
                        >
                          <Box>
                            <Paper elevation={0}>
                              <Typography variant="body2" gutterBottom>
                                {tm.name}
                              </Typography>
                              <Typography variant="body2" gutterBottom>
                                {tl.code}+{tm.steeringCode}
                              </Typography>
                            </Paper>
                          </Box>
                        </Box>
                      </TableCell>
                    );
                  })}
                </>
              );
            })}
          </TableRow>
        </TableHead>
        <TableBody>
          {(data.groups || []).map((row: any, index: any) => (
            <Row key={index} row={row} />
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}

import React from "react";
import { Typography, Box } from "@mui/material";
import {cleanUpHtml} from "@/utils/string-tools";

type Props = {
  customerBlock: any;
};

const Review = ({ customerBlock }: Props) => {
  const clean: any = cleanUpHtml(customerBlock.customer_text);
  return (
    <Box display={"flex"} flexDirection={"column"} gap={"24px"}>
      <Box
        sx={{
          fontWeight: "400",
          fontSize: "16px",
          lineHeight: "19.5px",
          color: "primary",
        }}
        dangerouslySetInnerHTML={{
          __html: clean,
        }}
      />
      <Box display={"flex"} gap={"16px"} alignItems={"center"}>
        <Box display={"flex"} flexDirection={"column"} gap={"8px"}>
          {customerBlock.customer.company_name ? (
            <Typography
              sx={{
                fontWeight: "600",
                fontSize: "18px",
                lineHeight: "22px",
                color: "secondary.main",
                textTransform: "uppercase",
              }}
            >
              {customerBlock.customer.company_name}
            </Typography>
          ) : (
            ""
          )}
          {customerBlock.customer.customer_name ? (
            <Typography
              sx={{
                fontWeight: "500",
                fontSize: "18px",
                lineHeight: "22px",
                color: "primary.main",
                textTransform: "capitalize",
              }}
            >
              {customerBlock.customer.customer_name}
            </Typography>
          ) : (
            ""
          )}
        </Box>
        {customerBlock.customer.photo.url ? (
          <Box
            component={"img"}
            src={customerBlock.customer.photo.url}
            alt={""}
            sx={{
              width: "80px",
              height: "80px",
              objectFit: "cover",
              borderRadius: "100%",
            }}
          />
        ) : (
          ""
        )}
      </Box>
    </Box>
  );
};

export default Review;

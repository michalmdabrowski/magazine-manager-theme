import VerticalAdverts from "@/components/Adverts/VerticalAdverts";
import SuggestedArticleTile from "@/components/SuggestedArticleTile";
import { Grid, Typography, useTheme } from "@mui/material";
import React from "react";

type Props = {
  content: any;
};

const SuggestedArticles = ({ content }: Props) => {
  const { breakpoints, palette, typography } = useTheme();

  return (
    <Grid
      item
      container
      flexDirection={"column"}
      alignItems={"center"}
      position={"relative"}
      mt={"20px"}
      py={"40px"}
      gap={"32px"}
      bgcolor={palette.secondary.light}
    >
      <Grid
        item
        container
        sx={{
          width: { xs: "90%", sm: "94%", md: "95%", lg: "83%" },
        }}
      >
        <Typography
          sx={{
            textAlign: typography.h2.textAlign,
            fontSize: "36px !important",
            lineHeight: "44px !important",
            fontWeight: "500",
            textTransform: "uppercase",
            fontFamily: typography.h2.fontFamily,
          }}
        >
          {content.suggested_articles_title
            ? content.suggested_articles_title
            : ""}
        </Typography>
      </Grid>
      <Grid
        item
        container
        flexDirection={{ xs: "column", lg: "row" }}
        alignItems={"start"}
        justifyContent={"space-between"}
        wrap={"nowrap"}
        sx={{
          width: { xs: "90%", sm: "94%", md: "95%", lg: "83%" },
        }}
      >
        <Grid
          item
          container
          rowSpacing={10}
          justifyContent={"center"}
          display={"grid"}
          gridTemplateColumns={"repeat(3, 1fr)"}
          gap={"24px"}
          sx={{
            [breakpoints.down("lg")]: {
              gridTemplateColumns: "repeat(2, 1fr)",
            },
            [breakpoints.down("md")]: {
              gridTemplateColumns: "repeat(1, 1fr)",
            },
          }}
        >
          {content.suggested_articles
            ? content.suggested_articles.map((article: any, index: number) => (
                <SuggestedArticleTile
                  key={"article-" + index}
                  article={article}
                  isInArticle={true}
                />
              ))
            : ""}
        </Grid>
      </Grid>
    </Grid>
  );
};

export default SuggestedArticles;

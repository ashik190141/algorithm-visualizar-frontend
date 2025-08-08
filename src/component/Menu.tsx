"use client";

import React, { useState } from "react";
import {
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Collapse,
} from "@mui/material";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import Link from "next/link";

const Menu = () => {
  const [openSearch, setOpenSearch] = useState(false);
  const [openSort, setOpenSort] = useState(false);

  const handleSearchClick = () => {
    setOpenSearch((prev) => !prev);
  };

  const handleSortClick = () => {
    setOpenSort((prev) => !prev);
  };

  return (
    <List>
      {/* Search Menu */}
      <ListItem disablePadding>
        <ListItemButton onClick={handleSearchClick}>
          <ListItemText primary="Search" />
          {openSearch ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>
      </ListItem>

      <Collapse in={openSearch} timeout="auto" unmountOnExit>
        <List component="div" disablePadding>
          <ListItem sx={{ pl: 4 }} disablePadding>
            <ListItemButton>
              <ListItemText primary="Linear Search" />
            </ListItemButton>
          </ListItem>
          <ListItem
            sx={{ pl: 4 }}
            disablePadding
            component={Link}
            href="/search/binary-search"
          >
            <ListItemButton>
              <ListItemText primary="Binary Search" />
            </ListItemButton>
          </ListItem>
        </List>
      </Collapse>

      {/* Sort Menu */}
      <ListItem disablePadding>
        <ListItemButton onClick={handleSortClick}>
          <ListItemText primary="Sort" />
          {openSort ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>
      </ListItem>

      <Collapse in={openSort} timeout="auto" unmountOnExit>
        <List component="div" disablePadding>
          <ListItem sx={{ pl: 4 }} disablePadding>
            <ListItemButton>
              <ListItemText primary="Bubble Sort" />
            </ListItemButton>
          </ListItem>
          <ListItem sx={{ pl: 4 }} disablePadding>
            <ListItemButton>
              <ListItemText primary="Insertion Sort" />
            </ListItemButton>
          </ListItem>
        </List>
      </Collapse>

      <ListItem key="Queue" disablePadding>
        <ListItemButton>
          <ListItemText primary="Queue" />
        </ListItemButton>
      </ListItem>

      <ListItem key="Create" disablePadding component={Link} href="/create">
        <ListItemButton>
          <ListItemText primary="Create Problem" />
        </ListItemButton>
      </ListItem>
    </List>
  );
};

export default Menu;

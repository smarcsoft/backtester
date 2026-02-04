You are a financial analyst. You need to create an application which allows you to backtest baskets of equities in a portfolio.
The analyst is interesting in themes. You should use the ICB classification structure to categorize themese together.
The application is composed of:
. A web based user interface
. A database containing the basket configurations selected by theh user



# The user interface
The user interface should be pretty sleek.
It should include the ability to register a user with a user name and a password
If the user has an account, it should allow the user to log in
The look and feel should appeal to a financial analyst

# The main workflow
The main workflow of the app is 4 main steps:
1. We select themes which ultimately end up with a list of subsectors.
2. We select securities belonging to these subsectors.
3. We adjust the weight of these securities
4. We backtest the basket of securities selected
5. We save the portfolio 

These 5 steps happen sequentially. 

The top part of the main window (below the main title) should reflect the steps of the workflow and update itself as the workflow is progressing.

## Theme selection
Once logged in, the user should be able to select a list of themes. The themes should be hierarchical per the hierarchy of the ICB classification structure from Industries to subsectors. The hierachy should be Industry -> Supersectors -> Sectors -> Subsetors. You should display the hierarchy of each Industry in such a way that if a user selects a higher node, all subnodes are selected by default. The user should then have the option of unselecting a node, which would in turn unselect all its child nodes. The full ICB classification should be displayed. For example, we should display the 11 industries, 20 subsectors, 45 sectors and 173 subsectors.

### Theme selection user experience
You should change the layout in such a way that nodes do not repeat themselves. For example, the Energy theme should not expand into the Energy industry. At the top level, the theme is the industry. 

To facilitate the expansion of the tree, it should be possible to click on the label of a node to expand the node. 

Clicking on a node should not entail a selection of the node. Expansion of the node is different from selection of the node and its children. If a node has children, it should be possible to click on a node to expand it. Selecting a node with children is done by clicking the checkbox associated with the node. If a node does not have any children, then clicking on it entails its selection.
The selection of a leaf node (subsectors) should not entail the selection of its siblings. We should be able to select one subsector at a time. If all leaf nodes are selected, when the common parent node need to be selected as a consequence. Similarly a parent need to be deselected if at least one of its children is not selected.

Create the ICB classification selection user experience in such a way that it fits on a single page. Scrolling should not be needed. It may make sense to have a multi column layout to display more than one tree structure horizontally.

To increase the user experience, we should alwazs display the selection summary. The fact of hiding it when nothing is selected forces the tree to go down when a selection is made which is confusing to the user.

## Security selection
Once the themes are selected, for each selection please display a list of securities relevant to these themes.
The user should be able to select the securities and include them in his basket portfolio. 

## Weight adjustements
Once the basket is created, we should be able to adjust the weights of each stock in the portfolio. Adjusting these weights should be intuitive for a financial analyst. We should be able to adjust the weights between 0 and 100%. Be creative but it make be a good idea to include sliders for the weight adjustment. Include graphs to see the effect of the weight adjustments on the overall portfolio.

Make sure the portolio is auto-balanced by default. Just keep the symbols on the companies selected as slice labels.
On the pie chart, do not generate a legend. It is cluttering the graph in practice.

The sum of the weights should always be 100% so if the user increases the weight of a security, the weight of the other securities should be decreased proportionnally to their current weights.


## Backtesting
Once the weights are configured, the UI should be able to backtest the portfolio over time. 
It is key to be able to backtest the portfolio before we can save it. The user interface need to include widgets to select the time period of the backtests and widgets to see the results of the backtest in 2 distinct sections.

### time period selection:
The financial analyst needs to enter the time period (from today back in time) of the backtest.
By default, a time horizon of one year is selected, but the time horizon should be adjustable between 10 years to 1 month, and when changed by the user, the portfolio should be backtested again. Be creative to find a user friendly control to select the time period. A simple drop down box with a list of prededined periods will not cut it. We should be able to select a range intuitively. The range selection should have a granularity level down to 1 day.
It is important to display the time period selected unambiguously with the following information:
1. Number of year and days display:
. The number of years selected. For example, if the user has selected a time period of 7.3 years, we should display 7 years.
. The number of days remaining from the number of years selected (the 0.3 years expressed in number of days)
2. Period selected:
The period selected should be a date range from today back to the corresponding number start date of the period in DD MMM YYYY format. The trigger to select a period is when we release the mouse button, not when we click on it. We should be able to click on the period, adjust the period while maintaining the mouse button clicked, the define the period when we unclick the mouse button.
As soon as the time period is selected, the backtest should start. While the backtest is running, the slider used to define the time period should be greyed out. It should be enabled again as soon as the backtest has finished running.


### backtest results
This part of the UI should display a graph of the daily portfolio valuation in an interactively.
If a portfolio has not been backtested yet, the graph should display itself but should be empty.

### Selected point
Below the graph we should have a section called "Selected point".
This section should contain:
. The date of the data point selected in the graph
. The list of securities, their weights in the portfolio and their prices
. The total portfolio value.

### Portfolio analytics
Below the "Selected point" section, we should have a section entitled "Portfolio Analytics".
This section should display performance metrics and the portfolio allocation.
This section should display various statistics such as the portfolio valuation and the portfolio weights when we select a datapoint in the graph for the date selected.
This section should always be displayed. Default values displayed should be the ones of the latest date of the period.

### interactions with the backtest results
If we have backtesting results, we should be able to select a point in the graph, which should update both the selected point section and the portfolio analytics section.
The graph should update itself if the time period changes with the results of the newly backtested portfolio.

### Backtesting logic
You need to calculate the performance of the portfolio defined from the start of the period to the end of the period (which is the current day).
The backtest starts with the weights of the securities in the portfolio.
The portfolio is valued every day from the daily prices of each security and the weight of each security in the portfolio.
The performance of the portfolio is derived from the daily valuations of the portfolio.
At the start of the period s, the value of the portfolio PV(s) is defined at 100. PV(s)=100


## Saving the portfolio
After the backtesting screen, once the user has validated the results of the backtest, the UI should offer a way to save the portfolio and the configuration of the backtest


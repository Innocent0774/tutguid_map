# TODO: Fix BuildingFilter.tsx and CampusMap.tsx Errors

## 1. Update campusBuildings.ts
- [x] Add `getFilteredBuildings(type, query)` function that calls `API.get('/map-search/filter?type=${type}&query=${query}')`
- [x] Add `getBuildingCountByType(type)` function that calls `API.get('/map-search/count/${type}')`

## 2. Update BuildingFilter.tsx
- [x] Import `useState` and `useEffect` from React
- [x] Add `buildingCounts` state as `Record<string, number>`
- [x] Add `useEffect` to fetch counts for all types ('all', 'academic', 'residential', etc.) on mount, handle errors gracefully
- [x] Update `getBuildingCount` to return `buildingCounts[type] || 0` synchronously

## 3. Update CampusMap.tsx
- [ ] Import `useState` and `useEffect` from React
- [ ] Add `buildings` state as `Building[]`
- [ ] Add `useEffect` to fetch filtered buildings using `getFilteredBuildings(selectedBuildingType, searchQuery)` when `selectedBuildingType` or `searchQuery` changes
- [ ] Remove the client-side `filteredBuildings` computation
- [ ] Update marker rendering to use `buildings` state instead of `filteredBuildings`

## 4. Testing
- [ ] Test BuildingFilter component: Verify counts update correctly for different types
- [ ] Test CampusMap component: Verify buildings filter correctly based on type and search query
- [ ] Test API endpoints: Ensure `/map-search/filter` and `/map-search/count` return expected data

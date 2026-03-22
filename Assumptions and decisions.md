1. Creating first a view page with mocks of building to make it view more as a real task, not just editing hard-coded object.
2. As target Angular version is 21 I have to use new best practices even if i didn't do it before - usage without modules, signals forms, new input and output syntax
2. Using more Angular Material design to skip HTML/CSS part
3. Emulating async nickname validation by creating observer, added 500ms delay so it will be also visible.  
4. Since cypress testing is widely used across real project, i've added it along with unit/component tests. 
5. As unit test for nickname-field.component is used only there, suggested to keep it near component. in case global utils will be added to the project, they should be in src/app/utils/. 

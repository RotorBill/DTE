/* Original, fictional training packages. No live organization or aircraft data. */
(function(root,factory){const catalog=factory();if(typeof module==='object'&&module.exports)module.exports=catalog;else root.DTECatalog=catalog;})(globalThis,()=>{
  const north={
    id:'ORG-N01',name:'Northfield Aviation Learning',short:'Northfield',fictional:true,
    description:'Fictional aircraft maintenance training organization · practical instructor development.',
    policy:{allowCombinedMentorAssessor:false},staff:[
      {id:'N-M01',name:'Mentor N01',roles:['Mentor']},
      {id:'N-A01',name:'Assessor N01',roles:['Assessor']}
    ],programs:[{
      id:'N-MIF',title:'Maintenance Instructor Foundations',revision:'0.1',status:'Demonstration',
      purpose:'Prepare aircraft maintenance personnel to design and facilitate a competency-based practical learning activity.',
      competency:{id:'IC-PREP',title:'Prepare and facilitate practical instruction',standard:'Plan a safe, measurable, trainee-centered activity and specify evidence of competent performance.'},
      module:{id:'N-M01',title:'Prepare a practical learning activity',scenario:'You have been asked to teach a new maintenance trainee to identify tools and resources for a fictional training fixture. No aircraft work is performed.',
      units:[
        {id:'U1',title:'Define the intended performance',minutes:25,objective:'Write an observable performance objective, conditions and standard for a training task.',
         presentation:{heading:'Start with performance',points:['Performance: what the learner must demonstrate.','Conditions: the resources and constraints provided.','Standard: what acceptable performance looks like.']},
         lesson:['CBTA begins with the required performance, not a list of topics. A task objective describes something an observer can see or hear.','In this fictional example, the learner identifies the resources listed on an approved training task card, checks the identifiers and explains how to handle a missing item. An instructor must not treat recall alone as verified performance.'],
         practice:{prompt:'Create a performance objective for the fictional resource-identification activity.',fields:[{id:'performance',label:'Observable performance'},{id:'conditions',label:'Conditions and resources'},{id:'standard',label:'Acceptable standard'}]},
         guidance:['Ask the candidate to explain why their objective can be observed.','Check that conditions and the acceptable standard can be evaluated consistently.']},
        {id:'U2',title:'Plan the learning activity',minutes:30,objective:'Sequence a demonstration, purposeful guided practice, and independent practice.',
         presentation:{heading:'Demonstrate → practice → observe',points:['Prepare the learning environment and confirm resources.','Model the expected task using the fictional fixture.','Give the learner practice with feedback before independent performance.']},
         lesson:['The instructor prepares an environment that supports the learning objective. Use a reference, a training fixture and an explicit performance expectation.','A demonstration shows both what to do and how to check the result. During guided practice, invite questions and provide specific feedback. Gradually reduce prompts before independent performance.'],
         practice:{prompt:'Plan the learning sequence. Make clear where feedback occurs and when the learner works independently.',fields:[{id:'setup',label:'Environment and resource checks'},{id:'sequence',label:'Demonstration and guided practice sequence'},{id:'feedback',label:'Feedback and transition to independent practice'}]},
         guidance:['Look for a realistic training sequence with an explicit preparation check.','Confirm the candidate distinguishes coaching from an independent assessment.']},
        {id:'U3',title:'Collect evidence and review',minutes:25,objective:'Identify evidence of performance and use it to plan further development.',
         presentation:{heading:'Evidence before judgment',points:['Observe the learner performing the task.','Compare observations with the performance standard.','Record evidence, feedback and next steps without assuming competence.']},
         lesson:['Evidence is the observed performance or work product that supports a judgment. Record what occurred, not a general impression of the learner.','Formative feedback helps the learner improve. A separate, controlled assessment uses established criteria and records an assessment decision. The training program defines further qualification requirements.'],
         practice:{prompt:'Specify an observation method and a feedback plan for the training activity.',fields:[{id:'evidence',label:'Observable evidence or work product'},{id:'criteria',label:'Criteria used to interpret evidence'},{id:'next',label:'Feedback and further development'}]},
         guidance:['Ask what evidence supports each proposed judgment.','Verify the plan does not equate training attendance with competency.']}
      ],mastery:{title:'Independent instructional plan',scenario:'A fictional trainee must demonstrate selection and verification of resources against a provided training task card. Independently prepare a short instructional plan with an objective, a learning sequence, and measurable evidence. Do not use actual company data or aircraft maintenance procedures.',criteria:[
        {id:'C1',title:'Observable objective',standard:'States a performance, conditions and a measurable standard.'},
        {id:'C2',title:'Instructional sequence',standard:'Includes environment preparation, demonstration, guided practice, feedback and independent performance.'},
        {id:'C3',title:'Evidence and decision boundary',standard:'Identifies observable evidence, an evidence-based judgment, and separates training from assessment.'}
      ]}}
    }]};
  const ridge={
    id:'ORG-R02',name:'Ridgeline Aviation Skills',short:'Ridgeline',fictional:true,
    description:'Fictional vocational aviation training organization · skills coaching and facilitation.',
    policy:{allowCombinedMentorAssessor:true},staff:[
      {id:'R-M01',name:'Mentor / Assessor R01',roles:['Mentor','Assessor']},
      {id:'R-A01',name:'Assessor R02',roles:['Assessor']}
    ],programs:[{
      id:'R-MIF',title:'Maintenance Instructor Development',revision:'0.1',status:'Demonstration',
      purpose:'Develop a maintenance instructor who can plan, teach and evaluate a learning activity using competency-based principles.',
      competency:{id:'IC-FAC',title:'Facilitate learning and monitor performance',standard:'Create a learner-centered briefing and structured practice with clear, observable outcomes.'},
      module:{id:'R-M01',title:'Facilitate a learning activity',scenario:'A fictional trainee is learning to recognize information on an example training record. Use synthetic records only; no real maintenance task is performed.',
      units:[
        {id:'U1',title:'Identify a learning need',minutes:25,objective:'Describe a competency gap and an observable learning outcome.',
         presentation:{heading:'Identify the gap',points:['Establish the performance required.','Identify current ability using evidence.','Plan development to address the difference.']},
         lesson:['Determine the required outcome before selecting instructional methods. Ask what the trainee can already demonstrate and what requires further practice.','Use a fictional record-identification scenario. Distinguish a trainee’s stated experience from observed ability.'],
         practice:{prompt:'Describe the competency gap and desired observable outcome.',fields:[{id:'gap',label:'Identified competency gap'},{id:'outcome',label:'Observable learning outcome'},{id:'standard',label:'Conditions and standard'}]},guidance:['Check that the trainee need is based on information rather than an assumption.','Ask how the outcome could be observed.']},
        {id:'U2',title:'Facilitate practice',minutes:30,objective:'Plan a learner-centered explanation, demonstration and guided practice.',
         presentation:{heading:'Facilitation supports performance',points:['Explain the purpose and expected outcome.','Demonstrate the task using a fictional record.','Invite the learner to practice and explain their reasoning.']},
         lesson:['Provide clear instructions, an example and adequate practice. Adjust the amount of guidance according to the observed needs of the trainee.','Use questions to check understanding and provide feedback linked to the objective.'],
         practice:{prompt:'Outline a learning sequence and feedback method.',fields:[{id:'briefing',label:'Briefing and demonstration'},{id:'practice',label:'Guided practice activity'},{id:'feedback',label:'Feedback method'}]},guidance:['Confirm the candidate encourages the trainee to perform and explain.','Identify when instructor prompts are removed.']},
        {id:'U3',title:'Observe and support development',minutes:25,objective:'Record observed performance and appropriate next steps.',
         presentation:{heading:'Feedback is specific',points:['Describe the actual performance.','Identify how it relates to the standard.','Agree on a specific improvement or further practice.']},
         lesson:['Document objective observations. Provide specific feedback based on performance and the established standard.','Do not make a qualification decision based only on an instructor’s impression. Follow the training program assessment process.'],
         practice:{prompt:'Plan how to observe performance and document feedback.',fields:[{id:'evidence',label:'Observable evidence'},{id:'standard',label:'Comparison with objective standard'},{id:'next',label:'Development action'}]},guidance:['Confirm the feedback is attributable and specific.','Ask how the trainee could demonstrate improvement.']}
      ],mastery:{title:'Independent facilitation plan',scenario:'Create a fictional learning activity for identifying information on a synthetic training record. State a learning need, outline facilitation and explain how evidence informs a further development decision.',criteria:[
        {id:'C1',title:'Identified learning need',standard:'Describes an evidence-based gap and observable outcome.'},
        {id:'C2',title:'Facilitation plan',standard:'Uses a clear briefing, demonstration, guided practice and feedback.'},
        {id:'C3',title:'Evidence and development',standard:'Identifies observable evidence and justified next action without assuming qualification.'}
      ]}}
    }]};
  return {schema:1,platform:'DTE',organizations:[north,ridge]};
});
